import React, { useEffect, useRef, useState } from 'react';
import { UploadCloud, X, Image as ImageIcon, AlertCircle, CheckCircle2 } from 'lucide-react';

export const REQUIRED_PHOTO_VIEWS = [
  { key: 'front', label: 'Front View' },
  { key: 'rear', label: 'Rear View' },
  { key: 'side', label: 'Side View' },
  { key: 'interior', label: 'Interior View' },
  { key: 'dashboard', label: 'Dashboard View' },
];

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_PHOTOS = 8;

function createCompressedThumbnail(file) {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const maxW = 240;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.65);
        URL.revokeObjectURL(url);
        resolve(dataUrl);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve('');
      };
      img.src = url;
    } catch {
      resolve('');
    }
  });
}

function formatSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function CarImageUpload({ photos = [], onChange, error = '' }) {
  const [uploadError, setUploadError] = useState('');
  const objectUrlsRef = useRef(new Set());

  // Clean up any active object URLs on unmount
  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  const handleFileForSlot = async (viewKey, viewLabel, fileList) => {
    setUploadError('');
    const file = fileList?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setUploadError('Only JPG, PNG, and WebP images are allowed.');
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setUploadError(`"${file.name}" exceeds the 5 MB file size limit.`);
      return;
    }

    const existing = photos.find((p) => p.view === viewKey);
    if (!existing && photos.length >= MAX_PHOTOS) {
      setUploadError(`Maximum ${MAX_PHOTOS} photos allowed.`);
      return;
    }

    if (existing?.objectUrl) {
      URL.revokeObjectURL(existing.objectUrl);
      objectUrlsRef.current.delete(existing.objectUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    objectUrlsRef.current.add(objectUrl);
    const previewUrl = await createCompressedThumbnail(file);

    const photoObj = {
      id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      view: viewKey,
      viewLabel,
      name: file.name,
      size: file.size,
      objectUrl,
      previewUrl,
    };

    if (existing) {
      onChange(photos.map((p) => (p.view === viewKey ? photoObj : p)));
    } else {
      onChange([...photos, photoObj]);
    }
  };

  const handleExtraFiles = async (fileList) => {
    setUploadError('');
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) {
      setUploadError(`Maximum ${MAX_PHOTOS} photos reached.`);
      return;
    }

    const next = [...photos];
    for (const file of files.slice(0, remaining)) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setUploadError(`Skipped "${file.name}": only JPG, PNG, and WebP are supported.`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setUploadError(`Skipped "${file.name}": exceeds 5 MB limit.`);
        continue;
      }
      const objectUrl = URL.createObjectURL(file);
      objectUrlsRef.current.add(objectUrl);
      const previewUrl = await createCompressedThumbnail(file);
      next.push({
        id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        view: `extra-${Date.now()}-${next.length}`,
        viewLabel: 'Additional Angle',
        name: file.name,
        size: file.size,
        objectUrl,
        previewUrl,
      });
    }
    onChange(next);
  };

  const handleRemove = (photo) => {
    if (photo.objectUrl) {
      URL.revokeObjectURL(photo.objectUrl);
      objectUrlsRef.current.delete(photo.objectUrl);
    }
    onChange(photos.filter((p) => p.id !== photo.id));
  };

  const requiredCount = REQUIRED_PHOTO_VIEWS.filter((v) =>
    photos.some((p) => p.view === v.key)
  ).length;
  const extraPhotos = photos.filter(
    (p) => !REQUIRED_PHOTO_VIEWS.some((v) => v.key === p.view)
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-sm font-bold text-[#123B70]">
            Upload Vehicle Photos
          </h3>
          <p className="text-xs text-[#64748B]">
            JPG, PNG, or WebP · Max 5 MB each · Up to {MAX_PHOTOS} photos total.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white/80 px-3 py-1 text-xs font-semibold text-[#123B70] tabular-nums">
          {requiredCount === REQUIRED_PHOTO_VIEWS.length ? (
            <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
          ) : (
            <ImageIcon className="h-3.5 w-3.5 text-[#2563EB]" />
          )}
          <span>
            {photos.length} / {MAX_PHOTOS} uploaded ({requiredCount}/5 required views)
          </span>
        </span>
      </div>

      {/* Required 5 View Slots */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {REQUIRED_PHOTO_VIEWS.map((slot) => {
          const uploaded = photos.find((p) => p.view === slot.key);
          const displaySrc = uploaded?.objectUrl || uploaded?.previewUrl;

          return (
            <div
              key={slot.key}
              className={`relative flex flex-col overflow-hidden rounded-[12px] border border-dashed transition-colors ${
                uploaded
                  ? 'border-[#2563EB]/60 bg-white/90 border-solid'
                  : 'border-[#94A3B8] bg-[#F8FAFC]/80 hover:border-[#2563EB]'
              }`}
            >
              {uploaded && displaySrc ? (
                <div className="relative aspect-[4/3] w-full bg-[#E2E8F0]">
                  <img
                    src={displaySrc}
                    alt={`${slot.label} preview`}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(uploaded)}
                    aria-label={`Remove ${slot.label} photo`}
                    className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#172033]/80 text-white hover:bg-[#DC2626] transition-colors cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <label className="flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center p-2 text-center">
                  <UploadCloud className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                  <span className="mt-1.5 text-[11px] font-semibold text-[#123B70]">
                    {slot.label}
                  </span>
                  <span className="text-[10px] text-[#64748B]">Required</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(e) => {
                      handleFileForSlot(slot.key, slot.label, e.target.files);
                      e.target.value = '';
                    }}
                  />
                </label>
              )}

              {uploaded ? (
                <div className="flex items-center justify-between gap-1 px-2 py-1.5 text-[10px]">
                  <span className="font-semibold text-[#123B70] truncate">{slot.label}</span>
                  <span className="text-[#64748B] shrink-0">{formatSize(uploaded.size)}</span>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Extra Optional Uploads */}
      <div className="flex flex-wrap items-center gap-3">
        {photos.length < MAX_PHOTOS ? (
          <label className="btn-secondary h-9 cursor-pointer px-4 text-xs">
            <UploadCloud className="h-3.5 w-3.5" />
            <span>Add Extra Photo ({MAX_PHOTOS - photos.length} left)</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="sr-only"
              onChange={(e) => {
                handleExtraFiles(e.target.files);
                e.target.value = '';
              }}
            />
          </label>
        ) : null}
        <p className="text-[11px] text-[#64748B]">
          Previews use local browser object URLs and compressed thumbnails stay on this device only.
        </p>
      </div>

      {extraPhotos.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {extraPhotos.map((photo) => {
            const src = photo.objectUrl || photo.previewUrl;
            return (
              <div
                key={photo.id}
                className="relative h-20 w-28 overflow-hidden rounded-[10px] border border-[#CBD5E1] bg-[#E2E8F0]"
              >
                {src ? (
                  <img src={src} alt={photo.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-[10px] text-[#64748B] px-1 text-center">
                    {photo.name}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => handleRemove(photo)}
                  aria-label={`Remove ${photo.name}`}
                  className="absolute right-1 top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#172033]/80 text-white hover:bg-[#DC2626] cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>
      ) : null}

      {uploadError || error ? (
        <p className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626]" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{uploadError || error}</span>
        </p>
      ) : null}
    </div>
  );
}

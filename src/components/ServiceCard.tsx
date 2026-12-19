import { useState } from "react";
import { Check, ChevronDown, Plus } from "lucide-react";
import {
  formatRupiah,
  type ServiceItem,
  type ServiceVariant,
} from "../data/catalog";
import { ServiceMedia } from "./MediaVisual";

interface ServiceCardProps {
  service: ServiceItem;
  qtyInCartForVariant: (serviceId: string, variantId: string) => number;
  onAdd: (service: ServiceItem, variant: ServiceVariant) => void;
  visible: boolean;
  delayMs?: number;
}

export function ServiceCard({
  service,
  qtyInCartForVariant,
  onAdd,
  visible,
  delayMs = 0,
}: ServiceCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    service.variants[0].id
  );
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant =
    service.variants.find((v) => v.id === selectedVariantId) ??
    service.variants[0];

  const qtyInCart = qtyInCartForVariant(service.id, activeVariant.id);

  const handleAdd = () => {
    onAdd(service, activeVariant);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  const categoryLabel =
    service.category === "Minyak"
      ? service.unitNote || "Minyak · 100 ml"
      : `Khusus ${service.category}`;

  return (
    <article
      style={{ transitionDelay: `${Math.min(delayMs, 240)}ms` }}
      className={`reveal-card ${visible ? "is-visible" : ""} group flex flex-col h-full rounded-2xl bg-white border border-[#d9cceb] overflow-hidden transition-shadow duration-200 hover:shadow-[0_10px_28px_-14px_rgba(59,26,110,0.28)]`}
    >
      {/* 1. Visual landscape 4:3 */}
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#ede7f6]">
        <ServiceMedia service={service} />
      </div>

      {/* Badan kartu */}
      <div className="flex flex-col flex-1 p-3 sm:p-4">
        {/* 2. Label kategori teks tipis (tanpa pill) */}
        <p className="text-[11px] font-medium text-[#5a4678] tracking-wide truncate">
          {categoryLabel}
        </p>

        {/* 3. Nama layanan */}
        <h3 className="mt-1 font-display font-semibold text-[15px] sm:text-lg text-[#1c0d36] leading-snug">
          {service.name}
        </h3>

        {/* 4. Deskripsi singkat */}
        <p className="mt-1 text-xs sm:text-[13px] text-[#5a4678] leading-relaxed line-clamp-2 min-h-[2.45rem]">
          {service.description}
        </p>

        {/* Bagian kontrol sejajar di bawah kartu */}
        <div className="mt-auto pt-3 flex flex-col gap-2.5">
          {/* 5. Dropdown Pilih Durasi/Paket */}
          {service.variants.length > 1 ? (
            <div className="relative">
              <label htmlFor={`variant-${service.id}`} className="sr-only">
                Pilih Durasi/Paket untuk {service.name} ({service.category})
              </label>
              <select
                id={`variant-${service.id}`}
                value={selectedVariantId}
                onChange={(e) => setSelectedVariantId(e.target.value)}
                className="w-full appearance-none rounded-xl bg-[#f5f1fc] border border-[#d9cceb] text-[#1c0d36] text-xs sm:text-[13px] font-medium h-9 pl-3 pr-8 focus:outline-none focus-visible:border-[#4c1d95] focus-visible:ring-2 focus-visible:ring-[#4c1d95]/20 transition-colors cursor-pointer"
              >
                {service.variants.map((variant) => (
                  <option key={variant.id} value={variant.id}>
                    {variant.label} — {formatRupiah(variant.price)}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none w-4 h-4 text-[#4c1d95] absolute right-2.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          ) : (
            <div className="h-9 px-3 rounded-xl bg-[#f5f1fc] border border-[#ede7f6] flex items-center text-xs sm:text-[13px] font-medium text-[#5a4678]">
              {activeVariant.label}
            </div>
          )}

          {/* 6. Harga */}
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-semibold text-sm sm:text-base text-[#3b1a6e] tabular-nums">
              {formatRupiah(activeVariant.price)}
            </span>
            {qtyInCart > 0 && (
              <span className="text-[11px] font-medium text-[#5a4678] tabular-nums whitespace-nowrap">
                {qtyInCart} di keranjang
              </span>
            )}
          </div>

          {/* 7. Tombol + Tambah ramah jempol */}
          <button
            type="button"
            onClick={handleAdd}
            className={`btn-press w-full h-10 sm:h-11 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b1a6e] ${
              justAdded
                ? "bg-[#1c0d36] text-white"
                : "bg-[#3b1a6e] hover:bg-[#4c1d95] text-white"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ditambahkan</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Tambah</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

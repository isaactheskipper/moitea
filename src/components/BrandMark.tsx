interface BrandMarkProps {
  inverse?: boolean;
}

export function BrandMark({ inverse = false }: BrandMarkProps) {
  return (
    <span className={`brand ${inverse ? 'brand--inverse' : ''}`} aria-label="Moi Tea Girls Senior School">
      <span className="brand__mark" aria-hidden="true">
        <span>MT</span>
        <i />
      </span>
      <span className="brand__type" aria-hidden="true">
        <strong>Moi Tea</strong>
        <small>Girls Senior School</small>
      </span>
    </span>
  );
}

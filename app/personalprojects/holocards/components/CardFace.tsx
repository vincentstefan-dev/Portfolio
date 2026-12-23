/** One side of a card. Only the front carries the holographic foil. */
export default function CardFace({ src, alt, back, eager }: { src: string; alt: string; back?: boolean; eager?: boolean }) {
  return (
    <div className={back ? "face back" : "face front"}>
      <img src={src} alt={alt} draggable={false} loading={eager ? "eager" : "lazy"} decoding="async" />
      {!back && (
        <>
          <i className="fx silver" />
          <i className="fx holo" />
          <i className="fx flare" />
          <i className="fx sheen" />
        </>
      )}
      <i className="fx bevel" />
    </div>
  );
}

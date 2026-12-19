/* "Adobo PutoShop" set in Cageroll. Exact brand capitalization lives here. */
export default function Wordmark({ as: Tag = 'span', className = '', size }) {
  return (
    <Tag className={`wordmark ${className}`} style={size ? { fontSize: size } : undefined}>
      Adobo <span className="wordmark__b">PutoShop</span>
    </Tag>
  );
}

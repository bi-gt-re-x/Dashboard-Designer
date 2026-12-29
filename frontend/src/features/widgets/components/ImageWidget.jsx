export default function ImageWidget({ widget }) {
  const { url, alt } = widget.settings

  // TODO: let people upload an image instead of pasting its address.
  return (
    <>
      <img src={url} alt={alt} />
      <p className="image-widget__caption">{widget.title}</p>
    </>
  )
}

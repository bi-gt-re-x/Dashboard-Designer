import WidgetHeader from './WidgetHeader.jsx'

export default function TextBlockWidget({ widget }) {
  // TODO: support formatting such as lists and links.
  return (
    <>
      <WidgetHeader title={widget.title} />
      <div className="note">
        <p>{widget.settings.text}</p>
      </div>
    </>
  )
}

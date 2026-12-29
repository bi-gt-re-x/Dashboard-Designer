import Input from '../../../components/ui/Input.jsx'
import Select from '../../../components/ui/Select.jsx'
import Toggle from '../../../components/ui/Toggle.jsx'

/**
 * Draws the right control for one entry in a widget's `fields` list.
 *
 * @param {{ field: import('../types/editor.types.js').SettingField, value: any, onChange: (value: any) => void }} props
 */
export default function SettingField({ field, value, onChange }) {
  const { label, control, options } = field
  const handleText = (event) => onChange(event.target.value)

  switch (control) {
    case 'toggle':
      return (
        <Toggle
          label={label}
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
      )
    case 'select':
      return <Select label={label} options={options} value={value} onChange={handleText} />
    case 'number':
      return (
        <Input
          label={label}
          type="number"
          value={value ?? ''}
          onChange={(event) =>
            onChange(event.target.value === '' ? null : event.target.valueAsNumber)
          }
        />
      )
    default:
      return (
        <Input
          label={label}
          multiline={control === 'textarea'}
          {...(control === 'datetime-local' && { type: control })}
          value={value ?? ''}
          onChange={handleText}
        />
      )
  }
}

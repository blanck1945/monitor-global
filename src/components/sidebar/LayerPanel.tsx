import { CATEGORY_ORDER, LAYERS_BY_CATEGORY } from '../../constants/layers'
import LayerGroup from './LayerGroup'

export default function LayerPanel() {
  return (
    <div style={{ flex: 1, overflowY: 'auto' }}>
      {CATEGORY_ORDER.map((cat) => (
        <LayerGroup key={cat} category={cat} layers={LAYERS_BY_CATEGORY[cat]} />
      ))}
    </div>
  )
}

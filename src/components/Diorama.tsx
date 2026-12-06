import { detailImage } from './detailImage'
import { img } from './Brand'
import { ART } from '../world'

/** The fixed scenery is painted into one image. The characters and controls remain separate. */
export function BackWall({ className }: { className: string }) {
  return (
    <div className={`backwall overflow-hidden bg-sky-soft ${className}`} aria-hidden="true">
      <img
        src={img(ART.diorama)}
        {...detailImage(ART.diorama, '(min-width: 1024px) 64vw, 100vw')}
        width={960}
        height={640}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[50%_65%]"
      />
      <span className="rim-over absolute inset-0 rounded-[inherit]" />
    </div>
  )
}

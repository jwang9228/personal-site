import Image from 'next/image';
import {
  UIC_DESIGN_STATEMENT,
  UIC_MODELS,
  UIC_SHOWCASE_LABEL
} from '@/app/lib/constants';

export default function UIC() {
  return (
    <div className='flex flex-col w-full'>
      <div className='flex flex-col gap-y-2
        pt-4 pb-12'
      >
        <span className='font-mono uppercase text-xs text-primary/70'>
          {UIC_SHOWCASE_LABEL}
        </span>
        <p className='text-sm text-primary/85
          leading-relaxed max-w-2xl'
        >
          {UIC_DESIGN_STATEMENT}
        </p>
      </div>
      <div className='flex flex-row
        items-baseline justify-start gap-8 tablet:gap-28'>
        {UIC_MODELS.map((model, i) => (
          <div
            key={model.name}
            className={`flex flex-col items-center gap-y-4
              shrink-0 ${model.sizeClass}`}
          >
              <Image
                src={`/experience/uic/${model.name}.webp`}
                alt={model.alt}
                width={600}
                height={600}
                className='w-full h-auto object-contain'
              />
              <div className='hidden tablet:flex justify-center items-baseline
                gap-x-2.5 whitespace-nowrap'>
                <span className='text-xs text-primary/75'>
                  {(i + 1).toString().padStart(2, '0')}.
                </span>
                <span className='text-sm text-primary/85
                  tracking-wide'>
                  {model.label}
                </span>
              </div>
          </div>
        ))}
      </div>
    </div>
  )
}

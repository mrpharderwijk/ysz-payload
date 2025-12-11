import RichText from '@/payload/elements/RichText'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

type IntroSectionProps = {
  description: DefaultTypedEditorState
}

export function IntroSection({ description }: IntroSectionProps) {
  return (
    <section className="my-16">
      <div className="max-w-[48rem] mx-auto">
        <RichText data={description} enableGutter={false} />
      </div>
    </section>
  )
}

import { formatAsWhatsApp } from '../../utils/text'
import PhoneFrame from '../ui/PhoneFrame'

export default function WhatsAppPreview({ text }: { text: string }) {
  return (
    <PhoneFrame background="#efeae2" caption="Prévia de como a mensagem chega no WhatsApp">
      <div className="flex flex-col items-end">
        {/* texto do usuário é escapado em formatAsWhatsApp antes de virar HTML */}
        <p className="m-0 max-w-[92%] rounded-base rounded-tr-sm bg-[#d9fdd3] px-3.5 py-3 text-[0.9375rem] leading-normal break-words whitespace-pre-line shadow-[0_1px_1px_rgb(0_0_0/10%)]" dangerouslySetInnerHTML={{ __html: formatAsWhatsApp(text) }} />
        <span className="mt-1 text-xs text-[#667781]" aria-hidden="true">agora ✓✓</span>
      </div>
    </PhoneFrame>
  )
}

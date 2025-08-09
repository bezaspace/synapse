import { ChatPanel } from '@/components/chat-panel'
import { ImagingViewer } from '@/components/imaging-viewer'

export default function WorkspacePage() {
  return (
    <div className="flex h-full flex-col lg:flex-row">
      <div className="flex-1 p-4 lg:p-6 lg:border-r">
        <ChatPanel />
      </div>
      <div className="lg:w-[40%] xl:w-[35%] p-4 lg:p-6 bg-card/50">
        <ImagingViewer />
      </div>
    </div>
  )
}

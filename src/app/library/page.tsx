import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LibraryTab } from "@/components/library-tab"
import { CasesTab } from "@/components/cases-tab"

export default function LibraryPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Tabs defaultValue="cases">
        <TabsList className="grid w-full grid-cols-2 sm:w-[400px]">
          <TabsTrigger value="library">Library</TabsTrigger>
          <TabsTrigger value="cases">Cases</TabsTrigger>
        </TabsList>
        <TabsContent value="library" className="mt-6">
          <LibraryTab />
        </TabsContent>
        <TabsContent value="cases" className="mt-6">
          <CasesTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

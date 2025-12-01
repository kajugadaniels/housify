"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "./tabs/OverviewTab";
import ActivityTab from "./tabs/ActivityTab";
import FilesTab from "./tabs/FilesTab";
import NotesTab from "./tabs/NotesTab";


export default function ProjectDetailsTabs({ project }: any) {
    return (
        <Tabs defaultValue="overview" className="w-full">
            {/* Tabs Header */}
            <TabsList className="grid grid-cols-4 w-full max-w-xl mx-auto bg-neutral-100/50 p-1 rounded-xl">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="files">Files</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>

            {/* Tabs Content */}
            <TabsContent value="overview">
                <OverviewTab project={project} />
            </TabsContent>

            <TabsContent value="activity">
                <ActivityTab projectId={project.id} />
            </TabsContent>

            <TabsContent value="files">
                <FilesTab project={project} />
            </TabsContent>

            <TabsContent value="notes">
                <NotesTab project={project} />
            </TabsContent>
        </Tabs>
    );
}

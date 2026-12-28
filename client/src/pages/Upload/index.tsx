import { HighlightWord, StepProgress } from "@/components/ui";
import { PROJECT_STEPS } from "@/constants";
import { useImageUpload } from "@/hooks";
import {
  PhotoTips,
  ProjectNameField,
  SampleRoomCard,
  UploadDropZone,
} from "./components";

const Upload = () => {
  const upload = useImageUpload();

  return (
    <div className="page-container flex flex-col gap-8 pt-6 pb-16 md:pt-8 md:pb-[72px]">
      <StepProgress steps={PROJECT_STEPS} currentIndex={0} />

      <section className="flex flex-col gap-2">
        <h1 className="font-display text-h3 md:text-h2">
          Upload your <HighlightWord tone="butter">room</HighlightWord> photo
        </h1>
        <p className="max-w-[640px] text-body-lg text-ink-soft">
          Start with a clear photo of the room you want to paint. You will
          choose the walls next.
        </p>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[3fr_2fr] xl:grid-cols-[7fr_5fr] xl:gap-8">
        <div className="flex flex-col gap-6">
          <UploadDropZone
            settings={upload.settings}
            phase={upload.phase}
            progress={upload.progress}
            file={upload.file}
            errorKind={upload.errorKind}
            onSelectFile={upload.selectFile}
            onDragOver={upload.dragOver}
            onDragLeave={upload.dragLeave}
            onDrop={upload.drop}
            onCancel={upload.cancel}
            onReset={upload.reset}
            onRetry={upload.canRetry ? upload.retry : undefined}
            onContinue={upload.continueToWalls}
            isContinuing={upload.isContinuing}
            hasContinueError={upload.hasContinueError}
          />
          <ProjectNameField
            value={upload.projectName}
            onChange={upload.setProjectName}
          />
        </div>
        <aside
          aria-label="Help"
          className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-1"
        >
          <PhotoTips settings={upload.settings} />
          {/* The sample is a JPG. */}
          {upload.settings.allowedTypes.includes("jpg") && (
            <SampleRoomCard onUseSample={upload.loadSampleRoom} />
          )}
        </aside>
      </div>
    </div>
  );
};

export default Upload;

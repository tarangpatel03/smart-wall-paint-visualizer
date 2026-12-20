import { Alert } from "@/components/ui/Alert";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CheckIcon } from "@/components/ui/icons/CheckIcon";
import { ROUTE_PATHS } from "@/constants/navigation.constant";
import { TAG_FAMILY_CLASSES } from "@/utils/tag.util";

export interface RegisterSuccessProps {
  firstName: string;
  email: string;
}

const AQUA = TAG_FAMILY_CLASSES.aqua;

export const RegisterSuccess = ({ firstName, email }: RegisterSuccessProps) => (
  <div className="flex flex-col items-center gap-5 rounded-organic bg-surface px-6 py-10 text-center shadow-sm md:px-10 md:py-12">
    <span
      className={`flex size-[72px] items-center justify-center rounded-[20px] ${AQUA.tile} ${AQUA.edgeWide}`}
    >
      <CheckIcon className="size-9" />
    </span>
    <div className="flex flex-col gap-2">
      <h1 className="font-display text-h3">You are all set, {firstName}</h1>
      <p className="text-body text-ink-soft">
        Your account is ready. Upload a photo of your room and try your first colour.
      </p>
    </div>
    <Alert variant="success" title="Account created" className="w-full">
      {email || "name@example.com"}
    </Alert>
    <ButtonLink to={ROUTE_PATHS.upload} size="lg" className="w-full">
      Start painting
    </ButtonLink>
    <ButtonLink to={ROUTE_PATHS.landing} variant="ghost">
      Back to home
    </ButtonLink>
  </div>
);

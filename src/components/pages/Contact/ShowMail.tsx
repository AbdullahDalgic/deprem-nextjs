import { EMAIL } from "@/utils/constants";
import { RiMailLine } from "react-icons/ri";

const ShowMail = () => {
  return (
    <a
      href={`mailto:${EMAIL}`}
      className="inline-flex items-center gap-2 text-primary hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
    >
      <RiMailLine className="text-lg" />
      <span>{EMAIL}</span>
    </a>
  );
};

export default ShowMail;

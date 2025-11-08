import { useParams } from "react-router-dom";
import { getProblemsByOlympiad } from "@/data/problems";
import PracticeSession from "@/components/PracticeSession";

const olympiadNames: Record<string, string> = {
  amc8: "AMC 8",
  amc10: "AMC 10",
  amc12: "AMC 12",
  aime: "AIME",
  uspho: "USAPhO",
  sciencebowl: "Science Bowl",
  sciencebee: "Science Bee",
  usabo: "USABO",
  usnco: "USNCO",
};

const ProblemList = () => {
  const { olympiadId } = useParams();
  const problems = getProblemsByOlympiad(olympiadId || "");
  const olympiadName = olympiadNames[olympiadId || ""] || "Problems";

  return (
    <PracticeSession 
      problems={problems} 
      olympiadId={olympiadId || ""} 
      olympiadName={olympiadName}
    />
  );
};

export default ProblemList;

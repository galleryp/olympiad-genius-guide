import { useParams, useLocation } from "react-router-dom";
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
  const location = useLocation();
  const problems = getProblemsByOlympiad(olympiadId || "");
  const olympiadName = olympiadNames[olympiadId || ""] || "Problems";
  
  const searchParams = new URLSearchParams(location.search);
  const mode = searchParams.get('mode') || 'practice';
  const timeLimit = mode === 'timed' ? getTimeLimitForOlympiad(olympiadId || '') : undefined;

  return (
    <PracticeSession 
      problems={problems} 
      olympiadId={olympiadId || ""} 
      olympiadName={olympiadName}
      mode={mode}
      timeLimit={timeLimit}
    />
  );
};

// Time limits in minutes based on real competition standards
const getTimeLimitForOlympiad = (olympiadId: string): number => {
  const timeLimits: Record<string, number> = {
    amc8: 40,
    amc10: 75,
    amc12: 75,
    aime: 180,
    uspho: 90,
    sciencebowl: 8,
    sciencebee: 5,
    usabo: 50,
    usnco: 110,
  };
  return timeLimits[olympiadId] || 60;
};

export default ProblemList;

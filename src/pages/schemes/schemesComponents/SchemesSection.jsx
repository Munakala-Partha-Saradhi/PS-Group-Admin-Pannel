// import SchemRow from "./SchemRow";
// const SchemesSection = ({ schemes }) => {
//   return (
//     <div className="flex-1 overflow-y-auto scrollbar-hide pb-6">
//       {schemes.map((item, i) => (
//         <SchemRow key={i} item={item} />
//       ))}
//     </div>
//   );
// };
// export default SchemesSection;


import { useState } from "react";
import Schemes from "../Schemes";
import { AVAILABLE_QUARTERS, SCHEMES_BY_PERIOD, getCurrentFiscalPeriod } from "../Schemes/schemesConfig";

const SchemesSection = () => {
  const { fiscalYear } = getCurrentFiscalPeriod();
  const [selectedQuarter, setSelectedQuarter] = useState("Q4");

  const schemesData = SCHEMES_BY_PERIOD[fiscalYear][selectedQuarter];

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Dropdown to select quarter */}
      <select
        value={selectedQuarter}
        onChange={(e) => setSelectedQuarter(e.target.value)}
        className="mb-4 p-2 border rounded"
      >
        {AVAILABLE_QUARTERS.map((q) => (
          <option key={q.id} value={q.id}>
            {q.label}
          </option>
        ))}
      </select>

      {/* Pass the selected quarter data to Schemes */}
      <Schemes scheme={schemesData} />
    </div>
  );
};

export default SchemesSection;





// import { useState } from "react";
// import Schemes from "../Schemes";
// import { AVAILABLE_QUARTERS, SCHEMES_BY_PERIOD, getCurrentFiscalPeriod } from "../Schemes/schemesConfig";

// const SchemesSection = () => {
//   const { fiscalYear, quarter: currentQuarter } = getCurrentFiscalPeriod();
//   const [selectedQuarter, setSelectedQuarter] = useState(currentQuarter);

//   const schemesData = SCHEMES_BY_PERIOD[fiscalYear][selectedQuarter];

//   return (
//     <div className="h-full flex flex-col overflow-hidden">
//       {/* Dropdown to select quarter */}
//       <select
//         value={selectedQuarter}
//         onChange={(e) => setSelectedQuarter(e.target.value)}
//         className="mb-4 p-2 border rounded"
//       >
//         {AVAILABLE_QUARTERS.map((q) => (
//           <option key={q.id} value={q.id}>
//             {q.label}
//           </option>
//         ))}
//       </select>

//       {/* Pass the selected quarter data to Schemes */}
//       <Schemes scheme={schemesData} />
//     </div>
//   );
// };

// export default SchemesSection;
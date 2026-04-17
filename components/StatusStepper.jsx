import React from "react";
import { Check, Calendar, CreditCard, FileText, Key } from "lucide-react";

const StatusStepper = ({
  currentStep = 1,
  alignment = "horizontal",
  steps = [],
  iconSize = "w-2.5 h-2.5",
  stepPadding = "p-1",
  marginlabel = "mt-2",
  marginVerticalStep = "ml-2",
  verticalLineHeightWidth = "w-0.5 h-12",
  lessCurrentStepLineColor = "bg-bluetheme",
  stepNameSize = "text-[10px]",
  currentLableStep = "text-bluetheme font-medium",
  lessCurrentLableStep = "text-gray-400 font-medium",
  equalCurrentStepIconColor = "text-bluetheme",
  lessCurrentStepIconColor = "text-gray-400",
  maxCurrentStepColor = "bg-bluetheme border-blueteme border",
  equalCurrentStepColor = "bg-white border-bluetheme border",
  lessCurrentStepColor = "bg-white border-gray-400 border ",
  stepNumberStyle = "text-xs w-4 h-4 text-center text-white",
}) => {
  const defaultSteps = [
    { label: "Booking", value: 0, icon: Calendar },
    { label: "Payment", value: 1, icon: CreditCard },
    { label: "Agreement", value: 2, icon: FileText },
    { label: "Handover", value: 3, icon: Key },
  ];

  const stepItems = steps.length > 0 ? steps : defaultSteps;
  const isVertical = alignment === "vertical";

  const getStepStyle = (stepValue) => {
    if (stepValue < currentStep) {
      return maxCurrentStepColor;
    }
    if (stepValue === currentStep) {
      return equalCurrentStepColor;
    }
    return lessCurrentStepColor;
  };

  const getLineStyle = (stepValue) => {
    return stepValue < currentStep ? lessCurrentStepLineColor : "bg-gray-300";
  };

  const getLabelStyle = (stepValue) => {
    return stepValue <= currentStep ? currentLableStep : lessCurrentLableStep;
  };

  if (isVertical) {
    return (
      <div className="relative flex flex-col">
        {stepItems.map((step, index) => {
          const StepIcon = step.icon;
          const stepNo = step?.stepNumber;
          console.log(step);
          return (
            <React.Fragment key={step.value}>
              <div className="flex gap-1.5 w-full">
                <div className="flex flex-col">
                  <div
                    className={`${stepPadding} ${marginVerticalStep} w-fit rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${getStepStyle(
                      step.value,
                    )}`}
                  >
                    {stepNo ? (
                      <div className={stepNumberStyle}>{stepNo}</div>
                    ) : StepIcon ? (
                      step.value < currentStep ? (
                        <Check
                          className={`${iconSize} text-white`}
                          strokeWidth={3}
                        />
                      ) : (
                        <StepIcon
                          className={`${iconSize} ${
                            step.value === currentStep
                              ? equalCurrentStepIconColor
                              : lessCurrentStepIconColor
                          }`}
                          strokeWidth={2}
                        />
                      )
                    ) : null}
                  </div>
                  {index < stepItems.length - 1 && (
                    <div className="flex justify-start ml-3">
                      <div
                        className={`${verticalLineHeightWidth} transition-all duration-300 ${getLineStyle(
                          step.value,
                        )}`}
                      />
                    </div>
                  )}
                </div>
                <div className="ml-4 flex flex-col flex-1 min-w-0">
                  <div className="flex items-center justify-between w-full gap-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={` ${stepNameSize} ${getLabelStyle(
                          step.value,
                        )}`}
                      >
                        {step.label}
                      </span>
                      {step?.dateType && (
                        <span className="text-[10px] text-gray-500">
                          ( {step.dateType} :{" "}
                          <span className="text-primary font-semibold">
                            {step.date}
                          </span>{" "}
                          )
                        </span>
                      )}
                    </div>
                    {step?.status && (
                      <div
                        className={`px-2 h-fit py-px flex justify-center items-center text-[8px] rounded-full font-bold ${
                          step?.status.toLowerCase() === "pending"
                            ? "text-red-600 border border-red-600 bg-red-100"
                            : "text-blue-800 border border-blue-800 bg-blue-100"
                        }`}
                      >
                        {step?.status}
                      </div>
                    )}
                  </div>
                  {/* {step?.description && (
                    <p
                      className="text-[11px] text-gray-400 line-clamp-2 cursor-default"
                      title={step?.description}
                    >
                      {step?.description}
                    </p>
                  )} */}
                  {step?.description && (
                    <p
                      className="text-[11px] text-gray-400 line-clamp-2 cursor-default"
                      title={step?.description}
                    >
                      {step.description
                        .split(/(https?:\/\/[^\s]+)/g)
                        .map((part, i) =>
                          /https?:\/\/[^\s]+/.test(part) ? (
                            <a
                              key={i}
                              href={part}
                              target="_blank"
                              rel="noreferrer"
                              className="text-bluetheme hover:underline cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {part}
                            </a>
                          ) : (
                            <span key={i}>{part}</span>
                          ),
                        )}
                    </p>
                  )}
                  {step?.media?.length > 0 && (
                    <div className="flex gap-2 mt-1.5">
                      {step.media.slice(0, 2).map((item, index) => (
                        <img
                          key={index}
                          src={item}
                          alt=""
                          className="rounded-md h-13 w-13 object-cover"
                        />
                      ))}

                      {step.media.length > 3 && (
                        <div className="h-13 w-13 flex items-center justify-center rounded-md bg-gray-100 text-[11px] text-gray-600 font-medium">
                          +{step.media.length - 3}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </React.Fragment>
            // <React.Fragment key={step.value}>
            //   <div className="flex items-center relative">
            //     <div
            //       className={`${stepPadding} ${marginVerticalStep} rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${getStepStyle(
            //         step.value
            //       )}`}
            //     >
            //       {StepIcon ? (
            //         step.value < currentStep ? (
            //           <Check
            //             className={`${iconSize} text-white`}
            //             strokeWidth={3}
            //           />
            //         ) : (
            //           <StepIcon
            //             className={`${iconSize} ${
            //               step.value === currentStep
            //                 ? equalCurrentStepIconColor
            //                 : lessCurrentStepIconColor
            //             }`}
            //             strokeWidth={2}
            //           />
            //         )
            //       ) : null}
            //     </div>
            //     <div className="ml-4 flex flex-col">
            //       <div
            //         className={` ${stepNameSize} ${getLabelStyle(
            //           step.value
            //         )} mb-px`}
            //       >
            //         {step.label}
            //       </div>
            //       {step?.description && (
            //         <div className="text-[11px] text-gray-400">
            //           {step?.description}
            //         </div>
            //       )}
            //     </div>
            //   </div>

            //   {index < stepItems.length - 1 && (
            //     <div className="flex justify-start ml-3">
            //       <div
            //         className={`${verticalLineHeightWidth} transition-all duration-300 ${getLineStyle(
            //           step.value
            //         )}`}
            //       />
            //     </div>
            //   )}
            // </React.Fragment>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex items-center">
      {stepItems.map((step, index) => {
        const StepIcon = step.icon;
        return (
          <React.Fragment key={step.value}>
            <div className="flex flex-col items-center relative">
              <div
                className={`${stepPadding} rounded-full flex items-center justify-center transition-all duration-300 ${getStepStyle(
                  step.value,
                )}`}
              >
                {StepIcon ? (
                  step.value < currentStep ? (
                    <Check
                      className={`${iconSize} text-white`}
                      strokeWidth={3}
                    />
                  ) : (
                    <StepIcon
                      className={`${iconSize} ${
                        step.value === currentStep
                          ? equalCurrentStepIconColor
                          : lessCurrentStepIconColor
                      }`}
                      strokeWidth={2}
                    />
                  )
                ) : null}
              </div>
              <span
                className={`absolute top-4 whitespace-nowrap ${stepNameSize} ${
                  StepIcon && marginlabel
                } ${getLabelStyle(step.value)}`}
              >
                {step.label}
              </span>
            </div>

            {index < stepItems.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-1 transition-all duration-300 ${getLineStyle(
                  step.value,
                )}`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default StatusStepper;

import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleRight,
  faArrowsRotate,
  faFire,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faCircleCheck,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faLightbulb } from "@fortawesome/free-regular-svg-icons";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "@/app/context/AuthContext";

type PopUpModelProps = {
  isOpen: boolean;
  onClose: () => void;
  isCorrect: boolean;
  successMessage: string | undefined;
  failureMessage: string | undefined;
  theoremId: string;
  assignmentId: string;
  xp: number;
};
export default function PopUpModel({
  isOpen,
  onClose,
  isCorrect,
  successMessage,
  failureMessage,
  theoremId,
  assignmentId,
  xp,
}: PopUpModelProps) {
  const navigate = useNavigate();
  const { user } = useUserContext();
  useEffect(() => {
    if (isOpen && isCorrect) {
      launchConfetti();
    }
  }, [isOpen, isCorrect]);

  const launchConfetti = () => {
    const duration = 1000;
    const end = Date.now() + duration;
    const colors = ["#22c55e", "#06b6d4", "#3b82f6"];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });

      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  function handleClickContinue() {
    onClose();
    if (isCorrect)
      navigate(
        `/${user.isAdmin ? "admin" : "user"}/assignments/${theoremId}/${assignmentId}`,
      );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}

          {/*
                motion.div = une version animée de <div>
                C’est comme si tu dis : “Donne-moi un div… mais avec des super pouvoirs d’animation” ⚡
                nous ne pouvons pas controler une div normale mais avec motion.div nous pouvons controler l'appartion et l'animation d'un div
                         initial={{ opacity: 0, scale: 0.9, y: 30 }}    : état au début (invisible,petit,un peut en bas)
                         animate={{ opacity: 1, scale: 1, y: 0 }}       : état final (visible , normale , position normale)
                         exit={{ opacity: 0, scale: 0.9, y: 30 }}       : quand popup se ferme
                         transition={{ duration: 0.25 }}                : vitesse animation
          */}
          <motion.div
            className="absolute inset-0 bg-black/30 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1.2, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.25 }}
            className={`relative z-10 w-105 rounded-2xl shadow-2xl bg-card p-6 border-t-4 ${isCorrect ? "border-[#3ea057]/80" : "border-[#b83844]/80"}`}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>

            {/* Header */}
            <div className="flex items-center gap-1 mb-4">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full text-xl ${isCorrect ? "text-[#3ea057]" : "text-[#cf6368]"}`}
              >
                {isCorrect ? (
                  <FontAwesomeIcon icon={faCircleCheck} />
                ) : (
                  <FontAwesomeIcon icon={faCircleXmark} />
                )}
              </div>
              <h2
                className={`text-xl font-semibold ${isCorrect ? "text-[#1b6c48]" : "text-[#b83844]"}`}
              >
                {isCorrect ? "Correct!" : "Incorrect"}
              </h2>
            </div>

            {/* Message */}
            <p className="text-gray-600 mb-4 text-sm">
              {isCorrect
                ? "Great job! You completed the expression correctly."
                : "Not quite right. Try again!"}
            </p>

            {/* Explanation / Hint */}
            <div
              className={`p-4 rounded-xl text-lg mb-6 flex gap-3 ${isCorrect ? "bg-[#f2f2f9]" : "bg-[#fbeaf1]"}`}
            >
              <FontAwesomeIcon
                icon={faLightbulb}
                className="text-[#f8d445] text-xl pt-2"
              />{" "}
              <div className="text-base">
                {isCorrect ? <>{successMessage}</> : <>{failureMessage}</>}
              </div>
            </div>

            {/* Footer */}
            {isCorrect ? (
              <div className="flex items-center justify-between mb-4 text-base px-12 font- font-semibold">
                <span className="text-[#318641] ">+ {xp} XP</span>
                <span className="text-orange-500 ">
                  <FontAwesomeIcon icon={faFire} /> Streak +1
                </span>
              </div>
            ) : (
              <div className="flex gap-5 mb-4 justify-center">
                <button className=" h-fit w-fit rounded-lg  bg-gray-100 hover:bg-gray-200 flex-center cursor-pointer">
                  <div className="flex items-center gap-2 py-1 px-9">
                    <FontAwesomeIcon
                      icon={faArrowsRotate}
                      className="text-base text-gray-600/70"
                    />
                    Retry
                  </div>
                </button>
                <button className=" h-fit w-fit rounded-lg bg-[#6689c0] text-white hover:bg-[#5881c2] flex-center cursor-pointer">
                  <div className="flex items-center gap-2 py-1 px-3">
                    {" "}
                    <FontAwesomeIcon icon={faAngleRight} className="text-lg" />
                    Show Answer
                  </div>
                </button>
              </div>
            )}

            {/* Action */}
            <div className="flex-center">
              <button
                onClick={handleClickContinue}
                className="px-10 mx-auto mt-2 py-2 text-base rounded-xl bg-[#318641] text-white font-medium hover:bg-green-800 cursor-pointer"
              >
                Continue
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

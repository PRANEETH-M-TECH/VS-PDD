import React from 'react';
import { BookOpen, Award, CheckCircle, Info } from 'lucide-react';

export const EducationScreen = () => {
  const exercises = [
    {
      title: "Spinal Extensor Stretch",
      description: "Stand up straight, interlace your fingers, and reach up as high as you can, palms facing the ceiling. Hold for 15 seconds.",
      duration: "15s x 3 reps"
    },
    {
      title: "Shoulder Rollbacks",
      description: "Roll your shoulders backward in a circular motion 10 times to pull back the hunched posture and align collarbones.",
      duration: "10 rolls x 2 sets"
    },
    {
      title: "Wall Neck Retractions",
      description: "Lean your back flat against a wall, gently pull your chin straight back (double-chin posture) to align cervical spine.",
      duration: "10s x 5 reps"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen px-6 pt-6 pb-28 max-w-md mx-auto page-enter page-enter-active space-y-5">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight flex items-center gap-2.5">
          <BookOpen className="text-brand-400" /> Posture Education
        </h2>
        <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
          Learn how to carry backpacks properly, maintain correct posture, and prevent orthopedic issues.
        </p>
      </div>

      {/* Backpack Rules Card */}
      <div className="glass-panel p-4.5 rounded-2xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute right-0 bottom-0 w-24 h-24 bg-brand-500/5 rounded-full blur-xl -z-10" />

        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <Award size={14} className="text-brand-400" /> The 10% Posture Standard
        </h3>
        <div className="space-y-3.5 text-xs text-slate-400 leading-relaxed">
          <p>
            Spinal growth in students continues until age 18. Carrying heavy loads during this period causes abnormal spinal curvatures (scoliosis, kyphosis).
          </p>
          <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-800/80">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Standard Recommendation</p>
            <p className="font-semibold text-slate-200">
              The weight of a schoolbag should never exceed <span className="text-brand-400 font-bold">10%</span> of the student's body weight.
            </p>
          </div>
        </div>
      </div>

      {/* Bag Organization Tips */}
      <div className="glass-panel p-4.5 rounded-2xl">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-3.5">
          How to Load Your Bag
        </h3>
        <div className="space-y-3">
          <div className="flex gap-3 items-start text-xs">
            <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-[10px]">1</span>
            <div>
              <p className="font-bold text-slate-200">Heavy Items First</p>
              <p className="text-slate-400 mt-0.5 text-[11px] leading-relaxed">Place textbooks and laptops deep in the bag, right against the back cushion. This maintains an optimal center of gravity.</p>
            </div>
          </div>

          <div className="flex gap-3 items-start text-xs">
            <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-[10px]">2</span>
            <div>
              <p className="font-bold text-slate-200">Double Strap Usage</p>
              <p className="text-slate-400 mt-0.5 text-[11px] leading-relaxed">Never sling the backpack over a single shoulder. It throws off alignment, leading to lateral spinal curvature.</p>
            </div>
          </div>

          <div className="flex gap-3 items-start text-xs">
            <span className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-[10px]">3</span>
            <div>
              <p className="font-bold text-slate-200">Adjust Strap Length</p>
              <p className="text-slate-400 mt-0.5 text-[11px] leading-relaxed">Keep the bag high on your torso. If the bag sags down past the beltline, it pulls the lower back forward, creating excessive strain.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stretches Section */}
      <div className="glass-panel p-4.5 rounded-2xl">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <Info size={14} className="text-brand-400" /> Back Relief Exercises
        </h3>
        <p className="text-[11px] text-slate-500 mb-4">
          Perform these 3 simple posture corrective stretches daily after returning from school or work:
        </p>

        <div className="space-y-4">
          {exercises.map((ex, idx) => (
            <div key={idx} className="p-3.5 bg-slate-950/40 border border-slate-800/60 rounded-xl flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-200">{ex.title}</h4>
                <span className="text-[9px] bg-brand-500/10 text-brand-400 border border-brand-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  {ex.duration}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                {ex.description}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

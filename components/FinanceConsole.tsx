"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Check, Clock3 } from "lucide-react";

const bars = [34, 46, 39, 58, 52, 67, 75, 69, 82, 88, 79, 94];

export function FinanceConsole() {
  const reduced = useReducedMotion();
  return (
    <motion.div className="finance-console" initial={reduced ? false : { opacity: 0, y: 22, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .72, delay: .16, ease: [0.2, 0.8, 0.2, 1] }}>
      <div className="console-head"><div><span className="pulse" />Live finance room</div><span>September</span></div>
      <div className="console-metrics">
        <div><span>Runway</span><strong>18.4 <small>mo</small></strong><em><ArrowUpRight /> +2.1 mo</em></div>
        <div><span>Gross margin</span><strong>68.2<small>%</small></strong><em><ArrowUpRight /> +3.8 pts</em></div>
        <div><span>Monthly burn</span><strong>₹32.6<small>L</small></strong><em className="warm"><ArrowDownRight /> −6.2%</em></div>
      </div>
      <div className="console-chart">
        <div className="chart-top"><div><span>Cash position</span><strong>₹5.98 cr</strong></div><span>12 months</span></div>
        <div className="bars" aria-hidden="true">{bars.map((height, i) => <motion.i key={i} initial={{ height: 0 }} animate={{ height: `${height}%` }} transition={{ duration: .7, delay: .65 + i * .035 }} />)}</div>
        <div className="chart-axis"><span>Oct</span><span>Jan</span><span>Apr</span><span>Jul</span><span>Sep</span></div>
      </div>
      <div className="console-tasks">
        <div><i><Check /></i><span><strong>Month-end close</strong>18 reconciliations complete</span><b>Done</b></div>
        <div><i className="amber"><Clock3 /></i><span><strong>Board pack</strong>Variance commentary in review</span><b className="amber-text">Today</b></div>
      </div>
      <div className="floating-note"><span>02</span><div><strong>Needs your attention</strong><p>Two vendor invoices could block input credit.</p></div></div>
    </motion.div>
  );
}

import { Factory, ShoppingBag, HardHat, HeartPulse } from 'lucide-react';

export const INDUSTRIES_DATA = {
  manufacturing: {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: Factory,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    challenges: [
      'Siloed shop floor and back-office data leading to inefficient resource allocation.',
      'Inaccurate raw material inventory resulting in costly production bottlenecks.',
      'Ineffective machine downtime tracking and preventative maintenance scheduling.'
    ],
    solution: 'Our ERP unifies your complete production lifecycle—from dynamic scheduling and multi-level BOM management to real-time machine telemetry. We bridge the gap between heavy machinery and back-end logic into a single pane of glass.',
    result: { 
      title: '30% Cost Reduction', 
      desc: 'Achieved through automated inventory capping and predictive maintenance.' 
    }
  },
  retail: {
    id: 'retail',
    name: 'Retail & E-Commerce',
    icon: ShoppingBag,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
    challenges: [
      'Disjointed multi-channel sales across physical POS and digital storefronts.',
      'Inconsistent multi-store inventory routing leading to over-purchasing.',
      'Fragmented customer loyalty history decreasing long-term retention.'
    ],
    solution: 'Seamlessly synchronize your terrestrial POS hardware, massive warehouse logistics, and global e-commerce platforms. Our architecture ensures that every checkout intelligently pings identical master inventory logic instantly.',
    result: { 
      title: 'Zero Manual Errors', 
      desc: 'Through strictly enforced global stock synchronization.' 
    }
  },
  construction: {
    id: 'construction',
    name: 'Heavy Construction',
    icon: HardHat,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    challenges: [
      'Exceedingly complex multi-tiered subcontractor coordination and lifecycle management.',
      'Unpredictable, shifting project costing disrupting master enterprise margins.',
      'Poor on-site mobile asset tracking heavily degrading heavy equipment lifespans.'
    ],
    solution: 'Track every foundation phase, physical asset, and third-party subcontractor natively. Global ERP enables dynamic job-costing engines integrated directly with on-site GPS telemetry to forcefully protect your margins on massive builds.',
    result: { 
      title: '15% Margin Increase', 
      desc: 'Generated entirely through automated bidding rules and strict cost controls.' 
    }
  },
  healthcare: {
    id: 'healthcare',
    name: 'Healthcare Services',
    icon: HeartPulse,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    challenges: [
      'Highly fragmented patient record management across disparate isolated hospital wings.',
      'Complex rotational shift scheduling leading to massive administrative overhead.',
      'Continuous exposure to severe federal compliance and external data security risks.'
    ],
    solution: 'Deploy a completely HIPAA-compliant foundational architecture that centrally merges complex doctor scheduling matrices, deep patient care history tracing, and flawlessly automated, pre-validated insurance billing protocols natively.',
    result: { 
      title: '100% Data Compliance', 
      desc: 'Verified by our natively embedded secure cloud architecture layers.' 
    }
  }
};

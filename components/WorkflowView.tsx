
import React from 'react';
import { planData } from '../data/cybersecurityPlan';
import Card from './shared/Card';

const CodeBlock: React.FC<{ command: string }> = ({ command }) => (
    <pre className="bg-cyber-bg p-3 rounded-md text-sm text-cyber-secondary font-mono overflow-x-auto">
        <code>{command}</code>
    </pre>
);

const WorkflowView: React.FC = () => {
  const { bug_bounty_workflow } = planData;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-cyber-primary mb-2">Bug Bounty Workflow</h1>
        <p className="text-cyber-text-dim">A systematic approach to bug bounty hunting. Follow this workflow to stay organized and efficient.</p>
      </div>

      <Card>
        <h2 className="text-2xl font-bold text-cyber-secondary mb-3">1. Target Selection</h2>
        <h3 className="font-semibold text-cyber-text mb-2">Criteria:</h3>
        <ul className="list-disc list-inside text-cyber-text-dim space-y-1 mb-4">
            {bug_bounty_workflow.target_selection.criteria.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
        <h3 className="font-semibold text-cyber-text mb-2">Tools:</h3>
        <ul className="list-disc list-inside text-cyber-text-dim space-y-1">
            {bug_bounty_workflow.target_selection.tools.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
      </Card>
      
      <Card>
        <h2 className="text-2xl font-bold text-cyber-secondary mb-3">2. Reconnaissance</h2>
        <div className="space-y-4">
            <div>
                <h3 className="font-semibold text-cyber-text">Subdomain Enumeration</h3>
                <CodeBlock command={bug_bounty_workflow.reconnaissance.subdomain_enum} />
            </div>
            <div>
                <h3 className="font-semibold text-cyber-text">Find Live Hosts</h3>
                <CodeBlock command={bug_bounty_workflow.reconnaissance.live_hosts} />
            </div>
             <div>
                <h3 className="font-semibold text-cyber-text">Content Discovery</h3>
                <CodeBlock command={bug_bounty_workflow.reconnaissance.content_discovery} />
            </div>
             <div>
                <h3 className="font-semibold text-cyber-text">JavaScript Analysis</h3>
                <CodeBlock command={bug_bounty_workflow.reconnaissance.js_analysis} />
            </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-2xl font-bold text-cyber-secondary mb-3">3. Testing Checklist</h2>
         <div className="overflow-x-auto">
            <table className="w-full min-w-max text-left">
                <thead className="border-b border-cyber-border">
                    <tr>
                        <th className="p-2">Vulnerability</th>
                        <th className="p-2">Example Payload</th>
                        <th className="p-2">Where to Test</th>
                    </tr>
                </thead>
                <tbody>
                    {bug_bounty_workflow.testing_checklist.map(item => (
                        <tr key={item.vuln} className="border-b border-cyber-border/50">
                            <td className="p-2 font-semibold">{item.vuln}</td>
                            <td className="p-2 font-mono text-sm text-cyber-primary">{item.payload}</td>
                            <td className="p-2 text-cyber-text-dim">{item.where}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
         </div>
      </Card>
      
      <Card>
        <h2 className="text-2xl font-bold text-cyber-secondary mb-3">4. Report Template</h2>
        <p className="text-cyber-text-dim mb-4">A good report is clear, concise, and reproducible.</p>
        <div className="bg-cyber-bg p-4 rounded-md space-y-2">
            <p><span className="font-semibold">Title:</span> {bug_bounty_workflow.report_template.title}</p>
            <p><span className="font-semibold">Severity:</span> {bug_bounty_workflow.report_template.severity}</p>
            <p className="font-semibold">Sections:</p>
            <ul className="list-disc list-inside pl-4 text-cyber-text-dim">
                {bug_bounty_workflow.report_template.sections.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
        </div>
      </Card>

    </div>
  );
};

export default WorkflowView;

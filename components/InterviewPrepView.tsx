
import React from 'react';
import { planData } from '../data/cybersecurityPlan';
import { InterviewQuestion } from '../types';
import Accordion from './shared/Accordion';

const QuestionAccordion: React.FC<{ question: InterviewQuestion }> = ({ question }) => (
  <Accordion title={<p className="font-semibold">{question.q}</p>}>
    <div className="text-cyber-text-dim space-y-2 text-sm">
        {question.topics && (
            <div>
                <h4 className="font-bold text-cyber-text">Key Topics:</h4>
                <ul className="list-disc list-inside">
                    {question.topics.map((topic, i) => <li key={i}>{topic}</li>)}
                </ul>
            </div>
        )}
        {question.tips && (
             <div>
                <h4 className="font-bold text-cyber-text">Tips ({question.framework} Framework):</h4>
                <ul className="list-disc list-inside">
                    {question.tips.map((tip, i) => <li key={i}>{tip}</li>)}
                </ul>
            </div>
        )}
    </div>
  </Accordion>
);

const InterviewPrepView: React.FC = () => {
  const { technical_questions, behavioral_questions } = planData.interview_prep;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-cyber-primary mb-2">Interview Preparation</h1>
        <p className="text-cyber-text-dim">Be prepared to showcase your knowledge and passion. Review these questions thoroughly.</p>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-cyber-secondary mb-4">Technical Questions</h2>
        <div>
          {technical_questions.map((q, i) => <QuestionAccordion key={i} question={q} />)}
        </div>
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-cyber-secondary mb-4">Behavioral Questions</h2>
        <div>
          {behavioral_questions.map((q, i) => <QuestionAccordion key={i} question={q} />)}
        </div>
      </div>
    </div>
  );
};

export default InterviewPrepView;

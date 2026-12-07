import type { TrajectoryMilestone } from '../../types';

import { Badge, Button, Card } from '../ui';

import styles from './MilestoneCard.module.css';

export interface MilestoneCardProps {
  milestone: TrajectoryMilestone;
  isExpanded: boolean;
  onToggleNotes: (id: string) => void;
  className?: string;
}

export function MilestoneCard({
  milestone,
  isExpanded,
  onToggleNotes,
  className = '',
}: MilestoneCardProps) {
  const notesPanelId = `notes-${milestone.id}`;

  return (
    <article className={className} aria-labelledby={`milestone-${milestone.id}-title`}>
      <Card
        as="div"
        tone={milestone.tone}
        drift={milestone.drift}
        floating
        floatPhase={milestone.floatPhase}
        interactive
        className={styles.milestoneCard}
      >
        <div className={styles.podHeader}>
          <Badge variant={milestone.tone}>{milestone.sectorCode}</Badge>
          <span className={styles.podMeta}>{milestone.period}</span>
        </div>

        <p className={styles.orgLine}>
          <strong>{milestone.organization}</strong> &bull; {milestone.roleOrContext}
        </p>

        <h3 id={`milestone-${milestone.id}-title`} className={styles.milestoneTitle}>
          {milestone.title}
        </h3>

        <p className={styles.milestoneSummary}>{milestone.summary}</p>

        <div className={styles.stackRow} aria-label="Technologies and concepts">
          {milestone.stack.map((tech) => (
            <Badge key={tech} variant="neutral">
              {tech}
            </Badge>
          ))}
        </div>

        <div className={styles.notesControl}>
          <Button
            variant="secondary"
            tone={milestone.tone}
            size="sm"
            aria-expanded={isExpanded}
            aria-controls={notesPanelId}
            onClick={() => onToggleNotes(milestone.id)}
          >
            {isExpanded ? 'Hide Architecture Notes −' : 'Architecture & Field Notes +'}
          </Button>
        </div>

        {isExpanded && (
          <div id={notesPanelId} className={styles.notesDrawer}>
            <h4 className={styles.notesHeading}>Technical Highlights</h4>
            <ul className={styles.notesList}>
              {milestone.architectureNotes.map((note, idx) => (
                <li key={idx} className={styles.noteItem}>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </article>
  );
}

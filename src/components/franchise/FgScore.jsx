import { fgScore } from '../../data/franchiseGrowth';
import { ScoreCard } from '../shared/ScoreCard';
import { ScrollPin } from '../shared/ScrollPin';
import { Button, Container, Eyebrow, Heading, Reveal, Section, Text } from '../ui';

export function FgScore() {
  return (
    <Section id="score" tone="mist" aria-labelledby="fg-score-title">
      <ScrollPin steps={4}>
      <Container className="grid items-center gap-grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="grid justify-items-start gap-6">
          <Reveal>
            <Eyebrow className="mb-0">Powered by PerformANT AI</Eyebrow>
          </Reveal>
          <Reveal order={1}>
            <Heading id="fg-score-title" className="max-w-[14ch]">
              {fgScore.title}
            </Heading>
          </Reveal>
          <Reveal order={2}>
            <Text size="lead" className="max-w-[40ch]">
              {fgScore.description}
            </Text>
          </Reveal>
          <Reveal order={3} className="mt-2">
            <Button href="#contact" variant="dark" arrow>
              Get Your System Readiness Score
            </Button>
          </Reveal>
        </div>

        <ScoreCard />
      </Container>
      </ScrollPin>
    </Section>
  );
}

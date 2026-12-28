
import { Divider } from '@/components/ui/divider';
import { formatDate } from '@/foundation/formatters/date';

export interface JourneyMessageDateDividerProps {
  readonly date: Date;
}

export function JourneyMessageDateDivider({
  date,
}: JourneyMessageDateDividerProps) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return null;
  }

  return (
    <Divider
      orientation="horizontal"
      label={formatDate(date)}
    />
  );
}

export default JourneyMessageDateDivider;

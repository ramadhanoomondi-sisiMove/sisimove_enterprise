
import {
  Container,
  type ContainerProps,
} from '@/components/ui';

export function NotificationPageContainer({
  size = '2xl',
  padded = true,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Container
      {...props}
      size={size}
      padded={padded}
      className={[
        'flex min-w-0 flex-col gap-6 py-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Container>
  );
}

export default NotificationPageContainer;

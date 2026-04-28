import React, { type ReactNode } from 'react';
import { Text } from 'react-native';
import { logger } from '../../../utils/logger';
import type { ModeTokens } from '../../../styles/tokens/types';

interface Props {
  children?: ReactNode;
  mode: ModeTokens;
}

type State = { hasError: boolean };

/**
 * React requires Error Boundaries to be class components. There is currently
 * no hook equivalent for `getDerivedStateFromError` or `componentDidCatch`,
 * so this component cannot be rewritten as a functional component.
 * See: https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary
 */
class RichContentErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, _info: { componentStack: string }) {
    logger.error('Rich content render failure', {
      reason: error.message,
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <Text style={{ color: this.props.mode['text-neutral-secondary'] }}>
          Unable to display response.
        </Text>
      );
    }
    return this.props.children;
  }
}

export default RichContentErrorBoundary;

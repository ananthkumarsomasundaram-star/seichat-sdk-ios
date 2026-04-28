import React, { type ReactNode } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from './styles';

export type Props = {
  children: Exclude<NonNullable<ReactNode>, string | number | boolean>;
  onError?: (error: Error, stackTrace: string) => void;
};
type State = { error: Error | null };

class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    if (typeof this.props.onError === 'function') {
      this.props.onError(error, info.componentStack);
    }
  }

  resetError = () => {
    this.setState({ error: null });
  };

  render() {
    return this.state.error ? (
      <SafeAreaView style={Styles.container}>
        <View style={Styles.content}>
          <Text testID="errorMessage" style={Styles.error}>
            Something went wrong.
          </Text>
          <TouchableOpacity
            testID="resetButton"
            style={Styles.button}
            onPress={() => this.resetError}
          >
            <Text style={Styles.buttonText}>Try again!</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    ) : (
      this.props.children
    );
  }
}
export default ErrorBoundary;

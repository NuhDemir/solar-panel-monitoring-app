import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Warning, ArrowClockwise } from 'phosphor-react-native';
import { colors, spacing, typography } from '../core/theme';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  handleRestart = () => {
    // Reset state to try rendering children again
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <View style={styles.content}>
            <View style={styles.iconContainer}>
              <Warning size={64} color={colors.error.main} weight="fill" />
            </View>
            
            <Text style={styles.title}>Bir şeyler ters gitti</Text>
            <Text style={styles.subtitle}>
              Beklenmedik bir hata oluştu. Endişelenmeyin, bu sizin hatanız değil.
            </Text>

            {__DEV__ && (
              <ScrollView style={styles.debugBox}>
                <Text style={styles.debugText}>
                  {this.state.error?.toString()}
                </Text>
              </ScrollView>
            )}

            <TouchableOpacity 
              style={styles.button} 
              onPress={this.handleRestart}
              activeOpacity={0.8}
            >
              <ArrowClockwise size={20} color="#FFF" weight="bold" />
              <Text style={styles.buttonText}>Tekrar Dene</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  content: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
  },
  iconContainer: {
    marginBottom: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.error.light,
    borderRadius: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.neutral.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  debugBox: {
    width: '100%',
    maxHeight: 150,
    backgroundColor: colors.neutral.surface,
    padding: spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    marginBottom: spacing.xl,
  },
  debugText: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: colors.error.main,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary.main,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 12,
    gap: spacing.sm,
    ...colors.shadows?.md,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ErrorBoundary;

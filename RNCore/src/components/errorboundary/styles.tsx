import { StyleSheet } from 'react-native';

export const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  content: {
    marginHorizontal: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: '300',
    paddingBottom: 20,
  },
  subtitle: {
    fontSize: 32,
    fontWeight: '800',
  },
  error: {
    fontSize: 16,
    paddingVertical: 16,
  },
  button: {
    backgroundColor: 'grey',
    padding: 14,
  },
  buttonText: {
    color: 'black',
    textAlign: 'center',
  },
});

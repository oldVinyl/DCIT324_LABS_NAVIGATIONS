import { StyleSheet } from 'react-native';

// Deliberately minimal. This is a navigation lab, not a design task — these
// styles only exist so the plain text is readable and not jammed against the
// screen edge. Shared here so the screens stay focused on navigation logic.
export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subheading: {
    fontSize: 15,
    color: '#555',
    marginBottom: 20,
  },
  card: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 14,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 15,
  },
  row: {
    fontSize: 15,
    marginVertical: 4,
  },
  spacer: {
    height: 20,
  },
});

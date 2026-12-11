import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { LinearTransition } from 'react-native-reanimated';
import EventRow from '../../src/components/EventRow';
import { ErrorState, LoadingState } from '../../src/components/QueryStatus';
import { useEvents } from '../../src/hooks/useEvents';
import { useSavedIds } from '../../src/hooks/useSavedIds';

function openEvent(id: number) {
  router.push(`/events/${id}`);
}

export default function EventsScreen() {
  const { savedIds, toggleSaved } = useSavedIds();
  const [search, setSearch] = useState('');
  const { data, isPending, isError, error, refetch, isRefetching } = useEvents();

  if (isPending) {
    return <LoadingState />;
  }

  if (isError) {
    return <ErrorState message={error.message} onRetry={() => refetch()} />;
  }

  const visibleEvents = data.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>
        Swipe or long-press an event to save it. Saved: {savedIds.length}
      </Text>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search events"
        style={styles.input}
      />
      <Animated.FlatList
        data={visibleEvents}
        keyExtractor={(e) => String(e.id)}
        itemLayoutAnimation={LinearTransition}
        removeClippedSubviews={false}
        keyboardShouldPersistTaps="handled"
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        renderItem={({ item }) => (
          <EventRow
            event={item}
            saved={savedIds.includes(item.id)}
            onOpen={openEvent}
            onToggleSaved={toggleSaved}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No events match</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f7f7f7',
  },
  hint: {
    marginBottom: 12,
    fontSize: 14,
    color: '#333',
  },
  input: {
    minHeight: 44,
    marginBottom: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  empty: {
    marginTop: 24,
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
  },
});

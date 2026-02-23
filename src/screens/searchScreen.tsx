import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { searchBooks, BookSearchItem } from "../api/booksApi";

type SearchScreenProps = {
  onSelectBook: (book: BookSearchItem) => void;
};

const SearchScreen = ({ onSelectBook }: SearchScreenProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<BookSearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      setResults([]);
      setError("");
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");
        const books = await searchBooks(trimmed);
        setResults(books);
      } catch (e: any) {
        setError(e?.message || "Something went wrong.");
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity disabled>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.title}>Search Book</Text>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Book title or author"
          placeholderTextColor="#888"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />
      </View>

      {loading && <ActivityIndicator style={styles.loader} color="#14b8a6" />}

      {!!error && <Text style={styles.errorText}>{error}</Text>}

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.resultItem}
            activeOpacity={0.8}
            onPress={() => onSelectBook(item)}
          >
            <Text style={styles.resultTitle} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.resultAuthor} numberOfLines={1}>
              by {item.author}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          query.trim() && !loading && !error ? (
            <Text style={styles.emptyText}>No books found.</Text>
          ) : null
        }
      />
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
  },
  headerSpacer: {
    width: 24,
  },
  searchContainer: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  loader: {
    marginTop: 8,
  },
  listContent: {
    paddingTop: 6,
    paddingBottom: 20,
  },
  resultItem: {
    paddingVertical: 8,
  },
  resultTitle: {
    color: "#14b8a6",
    fontSize: 17,
    fontWeight: "500",
  },
  resultAuthor: {
    marginTop: 2,
    color: "#9ca3af",
    fontSize: 13,
  },
  errorText: {
    marginTop: 8,
    color: "#dc2626",
    fontSize: 13,
  },
  emptyText: {
    marginTop: 10,
    color: "#9ca3af",
    fontSize: 14,
  },
});
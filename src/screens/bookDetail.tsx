import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { BookSearchItem } from "../api/booksApi";

type BookDetailScreenProps = {
  book: BookSearchItem;
  onBack: () => void;
};

const BookDetailScreen: React.FC<BookDetailScreenProps> = ({ book, onBack }) => {
  const authorBio =
    book.aboutAuthor ??
    `${book.author} is a writer known for ${book.title}. More author information is not available yet.`;

  const overview = book.overview ?? "No overview available for this book yet.";

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.card}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.topRow}>
            <TouchableOpacity onPress={onBack}>
              <Ionicons name="arrow-back" size={20} color="#111" />
            </TouchableOpacity>

            <TouchableOpacity disabled>
              <Ionicons name="search" size={20} color="#111" />
            </TouchableOpacity>
          </View>

          <Image
            source={{
              uri: book.coverUrl || "https://covers.openlibrary.org/b/id/10521664-L.jpg",
            }}
            style={styles.cover}
          />

          <Text style={styles.bookTitle} numberOfLines={2}>
            {book.title}
          </Text>
          <Text style={styles.author} numberOfLines={1}>
            {book.author}
          </Text>
          <Text style={styles.year}>
            Published in {book.publishedYear ? String(book.publishedYear) : "Unknown"}
          </Text>

          <View style={styles.ratingRow}>
            <View style={styles.stars}>
              <Ionicons name="star" size={14} color="#f5b301" />
              <Ionicons name="star" size={14} color="#f5b301" />
              <Ionicons name="star" size={14} color="#f5b301" />
              <Ionicons name="star" size={14} color="#f5b301" />
              <Ionicons name="star-outline" size={14} color="#f5b301" />
            </View>
            <Text style={styles.ratingText}>4.0 (350 reviews)</Text>
          </View>

          <Text style={styles.sectionTitle}>About the author</Text>
          <Text style={styles.sectionText} numberOfLines={4}>
            {authorBio}
          </Text>

          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.sectionText} numberOfLines={3}>
            {overview}
          </Text>

          <TouchableOpacity style={styles.button}>
            <Ionicons name="checkmark" size={16} color="#fff" />
            <Text style={styles.buttonText}>Book Read</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default BookDetailScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 16,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  cover: {
    width: 116,
    height: 174,
    borderRadius: 12,
    alignSelf: "center",
    marginTop: 0,
    marginBottom: 10,
    backgroundColor: "#ddd",
  },
  bookTitle: {
    textAlign: "center",
    fontSize: 32,
    fontWeight: "800",
    color: "#202020",
    lineHeight: 36,
    marginTop: 2,
    paddingHorizontal: 10,
  },
  author: {
    textAlign: "center",
    color: "#888",
    fontSize: 20,
    marginTop: 1,
  },
  year: {
    textAlign: "center",
    color: "#9a9a9a",
    fontSize: 18,
    marginTop: 1,
  },
  ratingRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 12,
  },
  stars: {
    flexDirection: "row",
    marginRight: 8,
    gap: 1,
  },
  ratingText: {
    fontSize: 13,
    color: "#222",
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1d1d1d",
    marginBottom: 4,
    marginTop: 4,
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#9a9a9a",
    marginBottom: 10,
  },
  button: {
    height: 50,
    borderRadius: 8,
    backgroundColor: "#53d1af",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 21,
    fontWeight: "600",
    marginLeft: 6,
  },
});
"use client"

import { useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  Dimensions,
} from "react-native"
import { useRouter, Link } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { useGame } from "../../src/context/GameContext"

const { width } = Dimensions.get("window")
const CARD_WIDTH = (width - 48) / 2

export default function GarageScreen() {
  const { cars, toggleFavorite } = useGame()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRarity, setFilterRarity] = useState<string | null>(null)
  const [filterFavorites, setFilterFavorites] = useState(false)
  const router = useRouter()

  // Filter cars
  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      searchTerm === "" ||
      car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.year.toString().includes(searchTerm)

    const matchesRarity = filterRarity === null || car.rarity === filterRarity
    const matchesFavorites = !filterFavorites || car.favorite === true

    return matchesSearch && matchesRarity && matchesFavorites
  })

  // Sort by rarity
  const rarityOrder = { legendary: 0, epic: 1, rare: 2, uncommon: 3, common: 4 }
  const sortedCars = [...filteredCars].sort((a, b) => {
    if (a.favorite && !b.favorite) return -1
    if (!a.favorite && b.favorite) return 1
    return rarityOrder[a.rarity as keyof typeof rarityOrder] - rarityOrder[b.rarity as keyof typeof rarityOrder]
  })

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "legendary":
        return "#E65100"
      case "epic":
        return "#6A1B9A"
      case "rare":
        return "#1565C0"
      case "uncommon":
        return "#2E7D32"
      default:
        return "#424242"
    }
  }

  const handleFavoriteToggle = (carId: string) => {
    toggleFavorite(carId)
  }

  const renderCarCard = ({ item: car }: { item: any }) => (
    <TouchableOpacity
      style={[styles.carCard, { borderColor: getRarityColor(car.rarity) }]}
      onPress={() => router.push(`/car/${car.id}`)}
    >
      <Image source={{ uri: car.image }} style={styles.carCardImage} />
      <View style={[styles.rarityBadge, { backgroundColor: getRarityColor(car.rarity) }]}>
        <Text style={styles.rarityText}>{car.rarity.toUpperCase()}</Text>
      </View>
      <TouchableOpacity style={styles.favoriteButton} onPress={() => handleFavoriteToggle(car.id)}>
        <Ionicons
          name={car.favorite ? "heart" : "heart-outline"}
          size={20}
          color={car.favorite ? "#DC143C" : "#FFFFFF"}
        />
      </TouchableOpacity>
      <View style={styles.carCardInfo}>
        <Text style={styles.carCardName} numberOfLines={1}>
          {car.make} {car.model}
        </Text>
        <View style={styles.carCardMeta}>
          <Text style={styles.carCardYear}>{car.year}</Text>
          <Text style={styles.carCardSpots}>Spotted {car.spotCount}x</Text>
        </View>
      </View>
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Garage</Text>
      </View>

      {/* Quick Actions */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickActions}>
        <Link href="/evolution" asChild>
          <TouchableOpacity style={[styles.quickActionButton, styles.evolutionButton]}>
            <Ionicons name="sparkles" size={16} color="#FFFFFF" />
            <Text style={styles.quickActionText}>Evolution</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/battle" asChild>
          <TouchableOpacity style={[styles.quickActionButton, styles.battleButton]}>
            <Ionicons name="flash" size={16} color="#FFFFFF" />
            <Text style={styles.quickActionText}>Battle</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/events" asChild>
          <TouchableOpacity style={[styles.quickActionButton, styles.eventsButton]}>
            <Ionicons name="calendar" size={16} color="#FFFFFF" />
            <Text style={styles.quickActionText}>Events</Text>
          </TouchableOpacity>
        </Link>
      </ScrollView>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          value={searchTerm}
          onChangeText={setSearchTerm}
          placeholder="Search cars..."
          placeholderTextColor="#9CA3AF"
        />
      </View>

      {/* Rarity Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        <TouchableOpacity
          style={[styles.filterButton, filterRarity === null && styles.filterButtonActive]}
          onPress={() => setFilterRarity(null)}
        >
          <Text style={[styles.filterText, filterRarity === null && styles.filterTextActive]}>All</Text>
        </TouchableOpacity>
        {["common", "uncommon", "rare", "epic", "legendary"].map((rarity) => (
          <TouchableOpacity
            key={rarity}
            style={[styles.filterButton, filterRarity === rarity && { backgroundColor: getRarityColor(rarity) }]}
            onPress={() => setFilterRarity(rarity)}
          >
            <Text style={[styles.filterText, filterRarity === rarity && styles.filterTextActive]}>
              {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={[styles.filterButton, filterFavorites && styles.filterButtonActive]}
          onPress={() => setFilterFavorites(!filterFavorites)}
        >
          <Ionicons name="heart" size={14} color={filterFavorites ? "#FFFFFF" : "#9CA3AF"} />
          <Text style={[styles.filterText, filterFavorites && styles.filterTextActive]}>Favorites</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Car Grid */}
      {sortedCars.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="car-sport-outline" size={64} color="#4B5563" />
          <Text style={styles.emptyTitle}>No cars found</Text>
          <Text style={styles.emptyText}>
            {cars.length === 0 ? "Your garage is empty. Go capture some cars!" : "No cars match your current filters."}
          </Text>
        </View>
      ) : (
        <FlatList
          data={sortedCars}
          renderItem={renderCarCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.carGrid}
          contentContainerStyle={styles.carGridContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  header: {
    padding: 16,
    backgroundColor: "#0A0A0A",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  quickActions: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxHeight: 60,
  },
  quickActionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    gap: 4,
  },
  evolutionButton: {
    backgroundColor: "#6A1B9A",
  },
  battleButton: {
    backgroundColor: "#8B0000",
  },
  eventsButton: {
    backgroundColor: "#DC143C",
  },
  quickActionText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141414",
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    paddingVertical: 12,
    fontSize: 16,
  },
  filters: {
    paddingHorizontal: 16,
    marginBottom: 16,
    maxHeight: 50,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    gap: 4,
  },
  filterButtonActive: {
    backgroundColor: "#8B0000",
  },
  filterText: {
    color: "#D1D5DB",
    fontSize: 14,
  },
  filterTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  carGrid: {
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  carGridContent: {
    paddingBottom: 16,
  },
  carCard: {
    width: CARD_WIDTH,
    backgroundColor: "#141414",
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 2,
    overflow: "hidden",
  },
  carCardImage: {
    width: "100%",
    height: CARD_WIDTH,
  },
  rarityBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  rarityText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  favoriteButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  carCardInfo: {
    padding: 12,
  },
  carCardName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  carCardMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  carCardYear: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  carCardSpots: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
  },
})

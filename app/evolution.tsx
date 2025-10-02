"use client"

import { useState } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native"
import { useRouter } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { useGame } from "../src/context/GameContext"

export default function EvolutionScreen() {
  const router = useRouter()
  const { cars, getEvolutionCandidates } = useGame()
  const [selectedCar, setSelectedCar] = useState<string | null>(null)

  const evolutionCandidates = getEvolutionCandidates()

  // Group cars by make and model
  const carGroups = cars.reduce(
    (groups, car) => {
      const key = `${car.make}-${car.model}`
      if (!groups[key]) {
        groups[key] = []
      }
      groups[key].push(car)
      return groups
    },
    {} as Record<string, typeof cars>,
  )

  const sortedCarGroups = Object.values(carGroups).sort((a, b) => {
    const aProgress = Math.max(...a.map((car) => (car.evolutionProgress || 0) / (car.evolutionThreshold || 100)))
    const bProgress = Math.max(...b.map((car) => (car.evolutionProgress || 0) / (car.evolutionThreshold || 100)))
    return bProgress - aProgress
  })

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "legendary":
        return "#F59E0B"
      case "epic":
        return "#8B5CF6"
      case "rare":
        return "#3B82F6"
      case "uncommon":
        return "#10B981"
      default:
        return "#6B7280"
    }
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Car Evolution</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons name="information-circle" size={20} color="#FFFFFF" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>How Evolution Works</Text>
            <Text style={styles.infoText}>
              Collect duplicate cars to increase their evolution progress. Once a car reaches 100% evolution progress,
              it can evolve to a higher rarity level, gaining improved stats and special abilities.
            </Text>
          </View>
        </View>

        {/* Evolution-ready cars */}
        {evolutionCandidates.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="sparkles" size={20} color="#FCD34D" />
              <Text style={styles.sectionTitle}>Ready to Evolve</Text>
            </View>
            <View style={styles.carGrid}>
              {evolutionCandidates.map((car) => (
                <TouchableOpacity
                  key={car.id}
                  style={[styles.evolutionCard, { borderColor: getRarityColor(car.rarity) }]}
                  onPress={() => setSelectedCar(car.id)}
                >
                  <Image source={{ uri: car.image }} style={styles.evolutionCardImage} />
                  <View style={styles.evolutionBadge}>
                    <Ionicons name="arrow-up-circle" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.evolutionCardInfo}>
                    <Text style={styles.evolutionCardName} numberOfLines={1}>
                      {car.make} {car.model}
                    </Text>
                    <View style={styles.progressBar}>
                      <View
                        style={[
                          styles.progressBarFill,
                          {
                            width: `${((car.evolutionProgress || 0) / (car.evolutionThreshold || 100)) * 100}%`,
                            backgroundColor: getRarityColor(car.rarity),
                          },
                        ]}
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Car Collections */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Car Collections</Text>
          {sortedCarGroups.length > 0 ? (
            sortedCarGroups.map((carGroup, index) => {
              const sortedCars = [...carGroup].sort((a, b) => {
                const rarityOrder = { legendary: 0, epic: 1, rare: 2, uncommon: 3, common: 4 }
                return (
                  rarityOrder[a.rarity as keyof typeof rarityOrder] - rarityOrder[b.rarity as keyof typeof rarityOrder]
                )
              })
              const displayCar = sortedCars[0]
              const canEvolve = sortedCars.some(
                (car) => (car.evolutionProgress || 0) >= (car.evolutionThreshold || 100),
              )

              return (
                <View key={index} style={styles.collectionCard}>
                  <View style={styles.collectionHeader}>
                    <Image source={{ uri: displayCar.image }} style={styles.collectionImage} />
                    <View style={styles.collectionInfo}>
                      <Text style={styles.collectionName}>
                        {displayCar.make} {displayCar.model}
                      </Text>
                      <Text style={styles.collectionCount}>
                        Owned: {sortedCars.length} {sortedCars.length > 1 ? "cars" : "car"}
                      </Text>
                      {canEvolve && (
                        <View style={styles.readyBadge}>
                          <Text style={styles.readyBadgeText}>Ready to Evolve</Text>
                        </View>
                      )}
                    </View>
                  </View>
                  <View style={styles.rarityIndicators}>
                    {sortedCars.map((car, carIndex) => (
                      <View
                        key={carIndex}
                        style={[styles.rarityDot, { backgroundColor: getRarityColor(car.rarity) }]}
                      />
                    ))}
                    {Array.from({ length: Math.max(0, 5 - sortedCars.length) }).map((_, i) => (
                      <View key={i} style={[styles.rarityDot, styles.rarityDotEmpty]} />
                    ))}
                  </View>
                </View>
              )
            })
          ) : (
            <Text style={styles.emptyText}>No car collections yet. Capture more cars to start evolving!</Text>
          )}
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#1E3A8A",
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  content: {
    padding: 16,
  },
  infoCard: {
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    marginBottom: 24,
  },
  infoIcon: {
    width: 32,
    height: 32,
    backgroundColor: "#3B82F6",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: "#D1D5DB",
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginLeft: 8,
  },
  carGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  evolutionCard: {
    width: "48%",
    backgroundColor: "#1F2937",
    borderRadius: 12,
    borderWidth: 2,
    overflow: "hidden",
  },
  evolutionCardImage: {
    width: "100%",
    height: 120,
  },
  evolutionBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    backgroundColor: "rgba(16, 185, 129, 0.9)",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  evolutionCardInfo: {
    padding: 12,
  },
  evolutionCardName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: "#374151",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  collectionCard: {
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  collectionHeader: {
    flexDirection: "row",
    marginBottom: 12,
  },
  collectionImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  collectionInfo: {
    flex: 1,
  },
  collectionName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  collectionCount: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  readyBadge: {
    backgroundColor: "#8B5CF6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginTop: 4,
  },
  readyBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  rarityIndicators: {
    flexDirection: "row",
    gap: 4,
  },
  rarityDot: {
    flex: 1,
    height: 8,
    borderRadius: 4,
  },
  rarityDotEmpty: {
    backgroundColor: "#374151",
  },
  emptyText: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
    paddingVertical: 32,
  },
})

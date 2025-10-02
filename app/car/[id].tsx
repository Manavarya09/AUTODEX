"use client"

import { useEffect, useState } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from "react-native"
import { useLocalSearchParams, useRouter, Link } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { useGame } from "../../src/context/GameContext"

const { width } = Dimensions.get("window")

export default function CarDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const { getCar, toggleFavorite, checkForEvolution, evolveCar } = useGame()

  const [carId] = useState(id as string)
  const [car, setCar] = useState(getCar((id as string) || ""))
  const [showStats, setShowStats] = useState(false)
  const [isEvolving, setIsEvolving] = useState(false)

  useEffect(() => {
    setCar(getCar((id as string) || ""))
  }, [id])

  if (!car) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: "#FFFFFF" }}>Loading car...</Text>
      </View>
    )
  }

  const canEvolve = carId ? checkForEvolution(carId) : false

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
      case "holographic":
        return "#EC4899"
      default:
        return "#6B7280"
    }
  }

  const handleFavoriteToggle = () => {
    if (carId) toggleFavorite(carId)
    setCar(getCar((id as string) || ""))
  }

  const handleEvolve = async () => {
    if (!carId || isEvolving) return
    setIsEvolving(true)
    try {
      await evolveCar(carId)
      setCar(getCar(carId))
    } finally {
      setIsEvolving(false)
    }
  }

  const progressPct = ((car.evolutionProgress || 0) / (car.evolutionThreshold || 100)) * 100

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header image */}
      <View style={styles.headerImageContainer}>
        <Image source={{ uri: car.image }} style={styles.headerImage} />
        <View style={styles.headerOverlay} />

        {/* Top actions */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity onPress={handleFavoriteToggle} style={styles.iconBtn}>
              <Ionicons name={car.favorite ? "heart" : "heart-outline"} size={20} color={car.favorite ? "#EF4444" : "#FFFFFF"} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="share-social-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Rarity badge */}
        <View style={[styles.rarityPill, { backgroundColor: getRarityColor(car.rarity) }]}>
          <Text style={styles.rarityText}>{car.rarity.toUpperCase()}</Text>
        </View>

        {/* Serial number */}
        {car.serialNumber && (
          <View style={styles.serialPill}>
            <Text style={styles.serialText}>{car.serialNumber}</Text>
          </View>
        )}
      </View>

      {/* Details */}
      <View style={styles.content}>
        <Text style={styles.title}>
          {car.make} {car.model}
        </Text>
        <Text style={styles.subtitle}>{car.year}</Text>

        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={14} color="#9CA3AF" />
          <Text style={styles.metaText}>Captured on {new Date(car.captureDate).toLocaleDateString()}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={14} color="#9CA3AF" />
          <Text style={styles.metaText}>{car.captureLocation.address}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="bar-chart-outline" size={14} color="#9CA3AF" />
          <Text style={styles.metaText}>Spotted {car.spotCount} times</Text>
        </View>

        {/* Evolution Progress */}
        {car.evolutionThreshold !== undefined && (
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>Evolution Progress</Text>
              {typeof car.duplicateCount === "number" && (
                <Text style={styles.cardMeta}>{car.duplicateCount} duplicate{car.duplicateCount === 1 ? "" : "s"}</Text>
              )}
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${progressPct}%`, backgroundColor: getRarityColor(car.rarity) }]} />
            </View>
            <View style={styles.progressRow}>
              <Text style={styles.progressText}>Progress</Text>
              <Text style={styles.progressValue}>
                {car.evolutionProgress}/{car.evolutionThreshold}
              </Text>
            </View>
            {canEvolve && (
              <TouchableOpacity style={[styles.primaryBtn, isEvolving && { opacity: 0.7 }]} onPress={handleEvolve} disabled={isEvolving}>
                <Ionicons name="sparkles" size={18} color="#FFFFFF" />
                <Text style={styles.primaryBtnText}>{isEvolving ? "Evolving..." : "Evolve Car"}</Text>
              </TouchableOpacity>
            )}
            {car.isEvolved && (
              <View style={styles.infoPill}>
                <Ionicons name="sparkles" size={16} color="#C4B5FD" />
                <Text style={{ color: "#C4B5FD", marginLeft: 6 }}>This car has been evolved</Text>
              </View>
            )}
          </View>
        )}

        {/* Stats */}
        {car.stats && (
          <View style={styles.card}>
            <TouchableOpacity style={styles.cardHeaderBtn} onPress={() => setShowStats(!showStats)}>
              <Text style={styles.cardTitle}>Car Stats</Text>
              <View style={styles.chevronCircle}>
                <Ionicons name={showStats ? "chevron-up" : "chevron-down"} size={16} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
            {showStats && (
              <View style={{ paddingTop: 8 }}>
                {(
                  [
                    ["Speed", car.stats.speed, "#3B82F6"],
                    ["Power", car.stats.power, "#EF4444"],
                    ["Handling", car.stats.handling, "#10B981"],
                    ["Popularity", car.stats.popularity, "#F59E0B"],
                    ["Collectibility", car.stats.collectibility, "#8B5CF6"],
                  ] as [string, number, string][]
                ).map(([label, value, color]) => (
                  <View key={label} style={{ marginBottom: 10 }}>
                    <View style={styles.statRow}>
                      <Text style={styles.statLabel}>{label}</Text>
                      <Text style={styles.statValue}>{value}</Text>
                    </View>
                    <View style={styles.progressBarBg}>
                      <View style={[styles.progressBarFill, { width: `${value}%`, backgroundColor: color }]} />
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Special Abilities */}
        {car.specialAbilities && car.specialAbilities.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Special Abilities</Text>
            <View style={styles.abilitiesGrid}>
              {car.specialAbilities.map((ability, idx) => (
                <View key={idx} style={styles.abilityPill}>
                  <Ionicons name="sparkles" size={14} color="#3B82F6" />
                  <Text style={styles.abilityText}>{ability}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Actions */}
        <View style={styles.actionsRow}>
          <Link href="/battle" asChild>
            <TouchableOpacity style={[styles.secondaryBtn, { backgroundColor: "#EF4444" }]}>
              <Ionicons name="flash" size={18} color="#FFFFFF" />
              <Text style={styles.secondaryBtnText}>Battle</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/trades" asChild>
            <TouchableOpacity style={[styles.secondaryBtn, { backgroundColor: "#3B82F6" }]}>
              <Ionicons name="swap-horizontal" size={18} color="#FFFFFF" />
              <Text style={styles.secondaryBtnText}>Trade</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  headerImageContainer: {
    width: "100%",
    height: width * 0.6,
    backgroundColor: "#1F2937",
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)",
  },
  topBar: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconBtn: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  rarityPill: {
    position: "absolute",
    bottom: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  rarityText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 12,
  },
  serialPill: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  serialText: {
    color: "#FFFFFF",
    fontFamily: "Courier",
    fontSize: 12,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    color: "#9CA3AF",
    marginTop: 2,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
  },
  metaText: {
    color: "#9CA3AF",
    fontSize: 13,
  },
  card: {
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  cardHeaderBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  cardMeta: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  chevronCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#374151",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  progressBarBg: {
    width: "100%",
    height: 8,
    backgroundColor: "#374151",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: 8,
    borderRadius: 4,
  },
  progressRow: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressText: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  progressValue: {
    color: "#FFFFFF",
    fontSize: 12,
  },
  infoPill: {
    marginTop: 8,
    backgroundColor: "rgba(139,92,246,0.3)",
    borderColor: "#8B5CF6",
    borderWidth: 1,
    padding: 8,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  statLabel: {
    color: "#9CA3AF",
    fontSize: 13,
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  abilitiesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
  abilityPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#374151",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  abilityText: {
    color: "#D1D5DB",
    fontSize: 12,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
  },
  secondaryBtnText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  primaryBtn: {
    marginTop: 10,
    backgroundColor: "#8B5CF6",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
})

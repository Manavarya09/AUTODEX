"use client"

import { useState } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native"
import { useRouter } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { useGame } from "../src/context/GameContext"

export default function BattleScreen() {
  const router = useRouter()
  const { cars, leaderboard, userBattleStats } = useGame()
  const [selectedCarId, setSelectedCarId] = useState<string | null>(null)
  const [selectedOpponentId, setSelectedOpponentId] = useState<string | null>(null)

  const battleReadyCars = [...cars].sort((a, b) => {
    const rarityOrder = { legendary: 0, epic: 1, rare: 2, uncommon: 3, common: 4 }
    return rarityOrder[a.rarity as keyof typeof rarityOrder] - rarityOrder[b.rarity as keyof typeof rarityOrder]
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

  const handleStartBattle = () => {
    if (!selectedCarId) return
    // Navigate to battle arena or show battle animation
    router.back()
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Car Battles</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Battle Stats */}
        <View style={styles.statsCard}>
          <Text style={styles.sectionTitle}>Battle Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <View style={[styles.statIcon, { backgroundColor: "rgba(16, 185, 129, 0.2)" }]}>
                <Ionicons name="trophy" size={18} color="#10B981" />
              </View>
              <Text style={styles.statValue}>{userBattleStats.wins}</Text>
              <Text style={styles.statLabel}>Wins</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statIcon, { backgroundColor: "rgba(239, 68, 68, 0.2)" }]}>
                <Ionicons name="shield" size={18} color="#EF4444" />
              </View>
              <Text style={styles.statValue}>{userBattleStats.losses}</Text>
              <Text style={styles.statLabel}>Losses</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statIcon, { backgroundColor: "rgba(59, 130, 246, 0.2)" }]}>
                <Ionicons name="flash" size={18} color="#3B82F6" />
              </View>
              <Text style={styles.statValue}>{userBattleStats.rating}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>
          {userBattleStats.winStreak > 1 && (
            <View style={styles.streakBadge}>
              <Text style={styles.streakText}>{userBattleStats.winStreak} Win Streak!</Text>
            </View>
          )}
        </View>

        {/* Select Your Car */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Your Car</Text>
          <View style={styles.carGrid}>
            {battleReadyCars.slice(0, 6).map((car) => (
              <TouchableOpacity
                key={car.id}
                style={[
                  styles.carCard,
                  { borderColor: getRarityColor(car.rarity) },
                  selectedCarId === car.id && styles.carCardSelected,
                ]}
                onPress={() => setSelectedCarId(car.id)}
              >
                <Image source={{ uri: car.image }} style={styles.carCardImage} />
                <View style={[styles.carRarityBadge, { backgroundColor: getRarityColor(car.rarity) }]}>
                  <Text style={styles.carRarityText}>{car.rarity.toUpperCase()}</Text>
                </View>
                <View style={styles.carCardInfo}>
                  <Text style={styles.carCardName} numberOfLines={1}>
                    {car.make}
                  </Text>
                  <Text style={styles.carCardModel} numberOfLines={1}>
                    {car.model}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Select Opponent */}
        {selectedCarId && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Opponent</Text>
            <View style={styles.opponentGrid}>
              {leaderboard.slice(0, 4).map((opponent) => (
                <TouchableOpacity
                  key={opponent.id}
                  style={[styles.opponentCard, selectedOpponentId === opponent.id && styles.opponentCardSelected]}
                  onPress={() => setSelectedOpponentId(opponent.id)}
                >
                  <Image source={{ uri: opponent.avatar }} style={styles.opponentAvatar} />
                  <View style={styles.opponentInfo}>
                    <Text style={styles.opponentName} numberOfLines={1}>
                      {opponent.username}
                    </Text>
                    <Text style={styles.opponentLevel}>Level {opponent.level}</Text>
                  </View>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={[styles.opponentCard, styles.randomOpponent]}
                onPress={() => setSelectedOpponentId("random")}
              >
                <View style={styles.randomOpponentIcon}>
                  <Ionicons name="shuffle" size={24} color="#3B82F6" />
                </View>
                <Text style={styles.randomOpponentText}>Random</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Battle Button */}
        {selectedCarId && (
          <TouchableOpacity
            style={[styles.battleButton, !selectedCarId && styles.battleButtonDisabled]}
            onPress={handleStartBattle}
            disabled={!selectedCarId}
          >
            <Text style={styles.battleButtonText}>Start Battle</Text>
          </TouchableOpacity>
        )}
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
    backgroundColor: "#7F1D1D",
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
  statsCard: {
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 4,
  },
  streakBadge: {
    backgroundColor: "#FCD34D",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: "center",
    marginTop: 12,
  },
  streakText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#78350F",
  },
  section: {
    marginBottom: 24,
  },
  carGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  carCard: {
    width: "48%",
    backgroundColor: "#1F2937",
    borderRadius: 12,
    borderWidth: 2,
    overflow: "hidden",
  },
  carCardSelected: {
    borderColor: "#3B82F6",
    borderWidth: 3,
  },
  carCardImage: {
    width: "100%",
    height: 120,
  },
  carRarityBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  carRarityText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  carCardInfo: {
    padding: 12,
  },
  carCardName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  carCardModel: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 2,
  },
  opponentGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  opponentCard: {
    width: "48%",
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  opponentCardSelected: {
    borderWidth: 2,
    borderColor: "#3B82F6",
  },
  opponentAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  opponentInfo: {
    flex: 1,
  },
  opponentName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  opponentLevel: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 2,
  },
  randomOpponent: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  },
  randomOpponentIcon: {
    width: 48,
    height: 48,
    backgroundColor: "#374151",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  randomOpponentText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  battleButton: {
    backgroundColor: "#3B82F6",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  battleButtonDisabled: {
    backgroundColor: "#374151",
  },
  battleButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
})

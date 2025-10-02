"use client"

import { useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from "react-native"
import { Link, useRouter } from "expo-router"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"
import { useAuth } from "../../src/context/AuthContext"
import { useGame } from "../../src/context/GameContext"

const { width } = Dimensions.get("window")

export default function HomeScreen() {
  const { currentUser } = useAuth()
  const { cars, quests, capturedCar, isCapturing, setCapturedCar, setIsCapturing } = useGame()
  const router = useRouter()

  // Get counts by rarity
  const rarityCount = {
    common: cars.filter((car) => car.rarity === "common").length,
    uncommon: cars.filter((car) => car.rarity === "uncommon").length,
    rare: cars.filter((car) => car.rarity === "rare").length,
    epic: cars.filter((car) => car.rarity === "epic").length,
    legendary: cars.filter((car) => car.rarity === "legendary").length,
  }

  // Reset capture state after animation
  useEffect(() => {
    if (isCapturing) {
      const timer = setTimeout(() => {
        setIsCapturing(false)
        setCapturedCar(null)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isCapturing])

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

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with user info */}
      <LinearGradient colors={["#000000", "#330000", "#660000"]} style={styles.header}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: currentUser?.avatar || "https://randomuser.me/api/portraits/men/32.jpg" }}
              style={styles.avatar}
            />
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{currentUser?.level || 1}</Text>
            </View>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.username}>{currentUser?.username || "User"}</Text>
            <View style={styles.levelContainer}>
              <View style={styles.levelPill}>
                <Text style={styles.levelPillText}>Level {currentUser?.level || 1}</Text>
              </View>
              <Text style={styles.xpText}>{currentUser?.experience || 0} XP</Text>
            </View>
          </View>
        </View>

        {/* Progress bar */}
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${((currentUser?.experience || 0) % 1000) / 10}%` }]} />
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{cars.length}</Text>
            <Text style={styles.statLabel}>Cars Spotted</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{rarityCount.legendary}</Text>
            <Text style={styles.statLabel}>Legendary</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{quests.filter((q) => !q.completed).length}</Text>
            <Text style={styles.statLabel}>Active Quests</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Daily Quests */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="sparkles" size={18} color="#8B0000" />
            <Text style={styles.sectionTitle}>Daily Quests</Text>
          </View>
          {quests
            .filter((quest) => !quest.completed && quest.type === "daily")
            .slice(0, 2)
            .map((quest) => (
              <View key={quest.id} style={styles.questCard}>
                <View style={styles.questHeader}>
                  <Text style={styles.questTitle}>{quest.title}</Text>
                  <View style={styles.rewardBadge}>
                    <Text style={styles.rewardText}>+{quest.reward} XP</Text>
                  </View>
                </View>
                <Text style={styles.questDescription}>{quest.description}</Text>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBarBg}>
                    <View
                      style={[styles.progressBarFill, { width: `${(quest.progress / quest.target.count) * 100}%` }]}
                    />
                  </View>
                  <Text style={styles.progressText}>
                    {quest.progress}/{quest.target.count}
                  </Text>
                </View>
              </View>
            ))}
          {quests.filter((quest) => !quest.completed && quest.type === "daily").length === 0 && (
            <Text style={styles.emptyText}>All daily quests completed! Check back tomorrow.</Text>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Link href="/(tabs)/camera" asChild>
            <TouchableOpacity style={styles.actionButton}>
              <View style={styles.actionIcon}>
                <Ionicons name="camera" size={24} color="#8B0000" />
              </View>
              <Text style={styles.actionText}>Capture</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/(tabs)/garage" asChild>
            <TouchableOpacity style={styles.actionButton}>
              <View style={styles.actionIcon}>
                <Ionicons name="trophy" size={24} color="#8B0000" />
              </View>
              <Text style={styles.actionText}>Garage</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/(tabs)/map" asChild>
            <TouchableOpacity style={styles.actionButton}>
              <View style={styles.actionIcon}>
                <Ionicons name="map" size={24} color="#8B0000" />
              </View>
              <Text style={styles.actionText}>Map</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Recent Captures */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Recent Captures</Text>
            <Link href="/(tabs)/garage" asChild>
              <TouchableOpacity>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </Link>
          </View>
          {cars.slice(0, 3).map((car) => (
            <TouchableOpacity key={car.id} style={styles.carCard} onPress={() => router.push(`/car/${car.id}`)}>
              <View style={[styles.carImage, { borderColor: getRarityColor(car.rarity) }]}>
                <Image source={{ uri: car.image }} style={styles.carImageInner} />
              </View>
              <View style={styles.carInfo}>
                <Text style={styles.carName}>
                  {car.make} {car.model}
                </Text>
                <View style={styles.carMeta}>
                  <Text style={styles.carYear}>{car.year}</Text>
                  <View style={[styles.rarityBadge, { backgroundColor: getRarityColor(car.rarity) }]}>
                    <Text style={styles.rarityText}>{car.rarity.toUpperCase()}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
          {cars.length === 0 && <Text style={styles.emptyText}>No cars captured yet. Go out and start spotting!</Text>}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  header: {
    paddingTop: 32,
    paddingBottom: 64,
    paddingHorizontal: 16,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  levelBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#8B0000",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  levelText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },
  userInfo: {
    marginLeft: 16,
    flex: 1,
  },
  username: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  levelContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  levelPill: {
    backgroundColor: "rgba(139, 0, 0, 0.3)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelPillText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  xpText: {
    color: "#D1D5DB",
    fontSize: 12,
    marginLeft: 8,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "rgba(26, 26, 26, 0.8)",
    borderRadius: 4,
    marginBottom: 24,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#8B0000",
    borderRadius: 4,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 12,
    color: "#D1D5DB",
    marginTop: 4,
  },
  content: {
    padding: 16,
    marginTop: -40,
  },
  section: {
    backgroundColor: "#0A0A0A",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginLeft: 8,
  },
  viewAllText: {
    fontSize: 14,
    color: "#DC143C",
  },
  questCard: {
    backgroundColor: "#141414",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  questHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  questTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    flex: 1,
  },
  rewardBadge: {
    backgroundColor: "#8B0000",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  rewardText: {
    fontSize: 12,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  questDescription: {
    fontSize: 14,
    color: "#D1D5DB",
    marginBottom: 12,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  progressBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: "#1F2937",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#8B0000",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: "#9CA3AF",
    minWidth: 40,
    textAlign: "right",
  },
  quickActions: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  actionIcon: {
    width: 48,
    height: 48,
    backgroundColor: "rgba(139, 0, 0, 0.2)",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    color: "#FFFFFF",
  },
  carCard: {
    flexDirection: "row",
    backgroundColor: "#141414",
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
  },
  carImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
    borderWidth: 2,
    overflow: "hidden",
  },
  carImageInner: {
    width: "100%",
    height: "100%",
  },
  carInfo: {
    marginLeft: 12,
    flex: 1,
    justifyContent: "center",
  },
  carName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  carMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  carYear: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  rarityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  rarityText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  emptyText: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
    paddingVertical: 24,
  },
})

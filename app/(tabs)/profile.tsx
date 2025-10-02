"use client"

import React from "react"
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"
import { useRouter, Link } from "expo-router"
import { useAuth } from "../../src/context/AuthContext"
import { useGame } from "../../src/context/GameContext"

const { width } = Dimensions.get("window")

export default function ProfileScreen() {
  const { currentUser, logout } = useAuth()
  const { cars, leaderboard } = useGame()
  const router = useRouter()

  // Get user's rank from leaderboard
  const userRank = leaderboard.findIndex((entry) => entry.id === "1") + 1 || 1

  // Count cars by rarity
  const rarityCount = {
    common: cars.filter((car) => car.rarity === "common").length,
    uncommon: cars.filter((car) => car.rarity === "uncommon").length,
    rare: cars.filter((car) => car.rarity === "rare").length,
    epic: cars.filter((car) => car.rarity === "epic").length,
    legendary: cars.filter((car) => car.rarity === "legendary").length,
  }

  // Get highest rarity cars for showcase (up to 3)
  const showcaseCars = [...cars]
    .sort((a, b) => {
      const rarityOrder = {
        legendary: 0,
        epic: 1,
        rare: 2,
        uncommon: 3,
        common: 4,
      }
      return (
        rarityOrder[a.rarity as keyof typeof rarityOrder] -
        rarityOrder[b.rarity as keyof typeof rarityOrder]
      )
    })
    .slice(0, 3)

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          logout()
          router.replace("/(auth)/login")
        },
      },
    ])
  }

  // Calculate level progress
  const currentLevel = currentUser?.level || 1
  const currentXP = currentUser?.experience || 0
  const xpToNextLevel = 1000
  const progressToNextLevel = (currentXP % xpToNextLevel) / xpToNextLevel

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
      {/* Header with gradient */}
      <LinearGradient colors={["#000000", "#330000", "#660000"]} style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>My Profile</Text>
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Profile Info */}
          <View style={styles.profileSection}>
            <View style={styles.avatarContainer}>
              <Image
                source={{
                  uri: currentUser?.avatar || "https://randomuser.me/api/portraits/men/32.jpg",
                }}
                style={styles.avatar}
              />
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>{currentLevel}</Text>
              </View>
            </View>
            <Text style={styles.username}>{currentUser?.username || "User"}</Text>

            {/* Level Progress */}
            <View style={styles.levelContainer}>
              <View style={styles.levelLabels}>
                <Text style={styles.levelLabel}>Level {currentLevel}</Text>
                <Text style={styles.levelLabel}>Level {currentLevel + 1}</Text>
              </View>
              <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, { width: `${progressToNextLevel * 100}%` }]} />
              </View>
              <Text style={styles.xpText}>
                {currentXP} / {xpToNextLevel} XP
              </Text>
            </View>

            {/* Stats Row */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{cars.length}</Text>
                <Text style={styles.statLabel}>Cars</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>#{userRank}</Text>
                <Text style={styles.statLabel}>Rank</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{rarityCount.legendary}</Text>
                <Text style={styles.statLabel}>Legendary</Text>
              </View>
            </View>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Car Showcase */}
        {showcaseCars.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="star" size={18} color="#E65100" />
              <Text style={styles.sectionTitle}>Rare Car Showcase</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.showcaseScroll}>
              {showcaseCars.map((car) => (
                <TouchableOpacity
                  key={car.id}
                  style={[
                    styles.showcaseCard,
                    { borderColor: getRarityColor(car.rarity) },
                  ]}
                  onPress={() => router.push(`/car/${car.id}`)}
                >
                  <Image source={{ uri: car.image }} style={styles.showcaseImage} />
                  <View style={styles.showcaseInfo}>
                    <Text style={styles.showcaseTitle} numberOfLines={1}>
                      {car.make} {car.model}
                    </Text>
                    <Text style={styles.showcaseYear}>{car.year}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Collection Stats */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="diamond" size={18} color="#8B0000" />
            <Text style={styles.sectionTitle}>Collection Stats</Text>
          </View>
          <View style={styles.statsGrid}>
            {Object.entries(rarityCount).map(([rarity, count]) => (
              <View key={rarity} style={styles.statCard}>
                <View style={[styles.statColorBar, { backgroundColor: getRarityColor(rarity) }]} />
                <Text style={styles.statRarity}>{rarity.charAt(0).toUpperCase() + rarity.slice(1)}</Text>
                <Text style={styles.statCount}>{count} cars</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Menu Options */}
        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: "rgba(59, 130, 246, 0.2)" }]}>
              <Ionicons name="trophy" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.menuText}>Leaderboards</Text>
            <View style={styles.menuBadge}>
              <Text style={styles.menuBadgeText}>#{userRank}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <Link href="/achievements" asChild>
            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: "rgba(245, 158, 11, 0.2)" }]}>
                <Ionicons name="medal" size={20} color="#F59E0B" />
              </View>
              <Text style={styles.menuText}>Achievements</Text>
              <View style={[styles.menuBadge, { backgroundColor: "#F59E0B" }]}>
                <Text style={[styles.menuBadgeText, { color: "#1F2937" }]}>New</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>

          <Link href="/evolution" asChild>
            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: "rgba(139, 92, 246, 0.2)" }]}>
                <Ionicons name="sparkles" size={20} color="#8B5CF6" />
              </View>
              <Text style={styles.menuText}>Car Evolution</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>

          <Link href="/battle" asChild>
            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: "rgba(239, 68, 68, 0.2)" }]}>
                <Ionicons name="flash" size={20} color="#EF4444" />
              </View>
              <Text style={styles.menuText}>Battle Arena</Text>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>

          <Link href="/events" asChild>
            <TouchableOpacity style={styles.menuItem}>
              <View style={[styles.menuIcon, { backgroundColor: "rgba(59, 130, 246, 0.2)" }]}>
                <Ionicons name="calendar" size={20} color="#3B82F6" />
              </View>
              <Text style={styles.menuText}>Events</Text>
              <View style={[styles.menuBadge, { backgroundColor: "#3B82F6" }]}>
                <Text style={styles.menuBadgeText}>3 Active</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </Link>

          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: "rgba(16, 185, 129, 0.2)" }]}>
              <Ionicons name="people" size={20} color="#10B981" />
            </View>
            <Text style={styles.menuText}>Car Clubs</Text>
            <View style={[styles.menuBadge, { backgroundColor: "#374151" }]}>
              <Text style={[styles.menuBadgeText, { color: "#D1D5DB" }]}>Soon</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: "rgba(59, 130, 246, 0.2)" }]}>
              <Ionicons name="notifications" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.menuText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: "rgba(59, 130, 246, 0.2)" }]}>
              <Ionicons name="settings" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.menuText}>Settings</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.menuIcon, { backgroundColor: "rgba(59, 130, 246, 0.2)" }]}>
              <Ionicons name="help-circle" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.menuText}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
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
    paddingBottom: 80,
  },
  headerContent: {
    paddingHorizontal: 16,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  logoutButton: {
    backgroundColor: "rgba(31, 41, 55, 0.5)",
    padding: 8,
    borderRadius: 20,
  },
  profileSection: {
    alignItems: "center",
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    borderColor: "#FFFFFF",
  },
  levelBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#3B82F6",
    borderRadius: 16,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  levelText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  username: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  levelContainer: {
    width: width * 0.8,
    marginBottom: 24,
  },
  levelLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  levelLabel: {
    fontSize: 12,
    color: "#D1D5DB",
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "rgba(55, 65, 81, 0.5)",
    borderRadius: 4,
    marginBottom: 4,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
  },
  xpText: {
    textAlign: "center",
    fontSize: 12,
    color: "#D1D5DB",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: width * 0.8,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 12,
    color: "#D1D5DB",
    marginTop: 4,
  },
  content: {
    paddingHorizontal: 16,
    marginTop: -60,
    paddingBottom: 32,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginLeft: 8,
  },
  showcaseScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  showcaseCard: {
    width: 120,
    backgroundColor: "#141414",
    borderRadius: 8,
    marginRight: 12,
    borderWidth: 2,
    overflow: "hidden",
  },
  showcaseImage: {
    width: "100%",
    height: 120,
  },
  showcaseInfo: {
    padding: 8,
  },
  showcaseTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  showcaseYear: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  statsGrid: {
    gap: 8,
  },
  statCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141414",
    borderRadius: 8,
    padding: 12,
  },
  statColorBar: {
    width: 4,
    height: 24,
    borderRadius: 2,
    marginRight: 12,
  },
  statRarity: {
    flex: 1,
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "500",
  },
  statCount: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  menuSection: {
    gap: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0A0A0A",
    borderRadius: 12,
    padding: 16,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  menuBadge: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  menuBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
})

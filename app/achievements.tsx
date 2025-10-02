"use client"

import React, { useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native"
import { useRouter } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { useGame } from "../src/context/GameContext"

const { width } = Dimensions.get("window")

export default function AchievementsScreen() {
  const router = useRouter()
  const { achievements, getAchievementProgress } = useGame()
  const [filterCompleted, setFilterCompleted] = useState<boolean | null>(null)

  // Get sorted achievements
  const sortedAchievements = getAchievementProgress()

  // Apply filter
  const filteredAchievements =
    filterCompleted === null
      ? sortedAchievements
      : sortedAchievements.filter((a) => a.completed === filterCompleted)

  // Calculate overall progress
  const totalAchievements = achievements.length
  const completedAchievements = achievements.filter((a) => a.completed).length
  const completionPercentage = Math.round((completedAchievements / totalAchievements) * 100)

  const renderAchievementCard = (achievement: any) => (
    <View key={achievement.id} style={[styles.achievementCard, achievement.completed && styles.completedCard]}>
      <View style={styles.achievementHeader}>
        <View style={[styles.achievementIcon, achievement.completed && styles.completedIcon]}>
          <Ionicons
            name={achievement.completed ? "trophy" : "trophy-outline"}
            size={24}
            color={achievement.completed ? "#F59E0B" : "#9CA3AF"}
          />
        </View>
        <View style={styles.achievementInfo}>
          <Text style={[styles.achievementTitle, achievement.completed && styles.completedTitle]}>
            {achievement.title}
          </Text>
          <Text style={styles.achievementDescription}>{achievement.description}</Text>
        </View>
        {achievement.completed && (
          <View style={styles.completedBadge}>
            <Ionicons name="checkmark" size={16} color="#FFFFFF" />
          </View>
        )}
      </View>

      {/* Progress bar for incomplete achievements */}
      {!achievement.completed && achievement.progress !== undefined && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.min((achievement.progress / achievement.target) * 100, 100)}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {achievement.progress}/{achievement.target}
          </Text>
        </View>
      )}

      {/* Reward */}
      <View style={styles.rewardContainer}>
        <Ionicons name="diamond-outline" size={16} color="#3B82F6" />
        <Text style={styles.rewardText}>
          +{typeof achievement.reward === 'object' ? achievement.reward.xp || '0' : achievement.reward} XP
        </Text>
      </View>
    </View>
  )

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Achievements</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Progress Overview */}
        <View style={styles.overviewCard}>
          <View style={styles.overviewHeader}>
            <View style={styles.overviewIcon}>
              <Ionicons name="trophy" size={24} color="#F59E0B" />
            </View>
            <View style={styles.overviewInfo}>
              <Text style={styles.overviewTitle}>Achievement Progress</Text>
              <Text style={styles.overviewSubtitle}>
                {completedAchievements} of {totalAchievements} completed
              </Text>
            </View>
          </View>
          <View style={styles.overviewProgress}>
            <View style={styles.overviewProgressBar}>
              <View
                style={[styles.overviewProgressFill, { width: `${completionPercentage}%` }]}
              />
            </View>
            <Text style={styles.overviewPercentage}>{completionPercentage}%</Text>
          </View>
          {completedAchievements === totalAchievements && (
            <Text style={styles.congratsText}>
              Congratulations! You've completed all achievements!
            </Text>
          )}
        </View>

        {/* Filter tabs */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterButton, filterCompleted === null && styles.activeFilter]}
            onPress={() => setFilterCompleted(null)}
          >
            <Text style={[styles.filterText, filterCompleted === null && styles.activeFilterText]}>
              All
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              styles.completedFilter,
              filterCompleted === true && styles.activeCompletedFilter,
            ]}
            onPress={() => setFilterCompleted(true)}
          >
            <Ionicons name="checkmark" size={14} color={filterCompleted === true ? "#FFFFFF" : "#10B981"} />
            <Text
              style={[
                styles.filterText,
                { color: filterCompleted === true ? "#FFFFFF" : "#10B981" },
              ]}
            >
              Completed
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              styles.progressFilter,
              filterCompleted === false && styles.activeProgressFilter,
            ]}
            onPress={() => setFilterCompleted(false)}
          >
            <Ionicons name="time" size={14} color={filterCompleted === false ? "#FFFFFF" : "#3B82F6"} />
            <Text
              style={[
                styles.filterText,
                { color: filterCompleted === false ? "#FFFFFF" : "#3B82F6" },
              ]}
            >
              In Progress
            </Text>
          </TouchableOpacity>
        </View>

        {/* Achievements List */}
        <View style={styles.achievementsList}>
          {filteredAchievements.map(renderAchievementCard)}
        </View>

        {filteredAchievements.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {filterCompleted === true
                ? "You haven't completed any achievements yet. Keep playing to unlock them!"
                : filterCompleted === false
                ? "All achievements completed! You're a master collector!"
                : "No achievements available."}
            </Text>
          </View>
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
    padding: 16,
    backgroundColor: "#1F2937",
    paddingTop: 50,
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  overviewCard: {
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  overviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  overviewIcon: {
    width: 48,
    height: 48,
    backgroundColor: "rgba(245, 158, 11, 0.2)",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  overviewInfo: {
    flex: 1,
  },
  overviewTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  overviewSubtitle: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 2,
  },
  overviewProgress: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  overviewProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#374151",
    borderRadius: 4,
    overflow: "hidden",
  },
  overviewProgressFill: {
    height: "100%",
    backgroundColor: "#3B82F6",
    borderRadius: 4,
  },
  overviewPercentage: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3B82F6",
    minWidth: 40,
    textAlign: "right",
  },
  congratsText: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
    color: "#F59E0B",
    marginTop: 12,
  },
  filterContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#374151",
    gap: 4,
  },
  activeFilter: {
    backgroundColor: "#3B82F6",
  },
  completedFilter: {
    borderWidth: 1,
    borderColor: "#10B981",
  },
  activeCompletedFilter: {
    backgroundColor: "#10B981",
  },
  progressFilter: {
    borderWidth: 1,
    borderColor: "#3B82F6",
  },
  activeProgressFilter: {
    backgroundColor: "#3B82F6",
  },
  filterText: {
    fontSize: 14,
    color: "#D1D5DB",
  },
  activeFilterText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: "transparent",
  },
  completedCard: {
    borderColor: "#10B981",
    backgroundColor: "rgba(16, 185, 129, 0.1)",
  },
  achievementHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  completedIcon: {
    backgroundColor: "rgba(245, 158, 11, 0.2)",
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#D1D5DB",
    marginBottom: 4,
  },
  completedTitle: {
    color: "#FFFFFF",
  },
  achievementDescription: {
    fontSize: 14,
    color: "#9CA3AF",
    lineHeight: 20,
  },
  completedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: "#374151",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#3B82F6",
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: "#9CA3AF",
    minWidth: 40,
    textAlign: "right",
  },
  rewardContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  rewardText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3B82F6",
  },
  emptyContainer: {
    paddingVertical: 32,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
    paddingHorizontal: 16,
    lineHeight: 20,
  },
})
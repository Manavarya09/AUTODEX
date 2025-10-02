"use client"

import { useState } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native"
import { useRouter } from "expo-router"
import { Ionicons } from "@expo/vector-icons"
import { useGame } from "../src/context/GameContext"

export default function EventsScreen() {
  const router = useRouter()
  const { events, joinEvent } = useGame()
  const [filterType, setFilterType] = useState<string | null>(null)

  const activeEvents = events.filter(
    (event) => event.isActive && new Date(event.startDate) <= new Date() && new Date(event.endDate) >= new Date(),
  )

  const upcomingEvents = events.filter((event) => event.isActive && new Date(event.startDate) > new Date())

  const filteredEvents = events.filter((event) => filterType === null || event.type === filterType)

  const handleJoinEvent = async (eventId: string) => {
    await joinEvent(eventId)
  }

  const getDaysRemaining = (endDate: Date | string) => {
    const end = typeof endDate === "string" ? new Date(endDate) : endDate
    const days = Math.ceil((end.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    return days
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Events</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        <TouchableOpacity
          style={[styles.filterButton, filterType === null && styles.filterButtonActive]}
          onPress={() => setFilterType(null)}
        >
          <Text style={[styles.filterText, filterType === null && styles.filterTextActive]}>All</Text>
        </TouchableOpacity>
        {["weekly", "special", "city", "global"].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.filterButton, filterType === type && styles.filterButtonActive]}
            onPress={() => setFilterType(type)}
          >
            <Text style={[styles.filterText, filterType === type && styles.filterTextActive]}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Active Events */}
        {activeEvents.length > 0 && filterType === null && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="calendar" size={18} color="#3B82F6" />
              <Text style={styles.sectionTitle}>Active Events</Text>
            </View>
            {activeEvents.map((event) => (
              <View key={event.id} style={styles.eventCard}>
                {event.image && <Image source={{ uri: event.image }} style={styles.eventImage} />}
                <View style={styles.eventContent}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventDescription} numberOfLines={2}>
                    {event.description}
                  </Text>
                  <View style={styles.eventMeta}>
                    <View style={styles.eventMetaItem}>
                      <Ionicons name="time-outline" size={14} color="#9CA3AF" />
                      <Text style={styles.eventMetaText}>{getDaysRemaining(event.endDate)} days left</Text>
                    </View>
                    {event.location && (
                      <View style={styles.eventMetaItem}>
                        <Ionicons name="location-outline" size={14} color="#9CA3AF" />
                        <Text style={styles.eventMetaText}>Location Event</Text>
                      </View>
                    )}
                  </View>
                  <TouchableOpacity
                    style={[styles.joinButton, event.isJoined && styles.joinButtonJoined]}
                    onPress={() => handleJoinEvent(event.id)}
                    disabled={event.isJoined}
                  >
                    <Text style={styles.joinButtonText}>{event.isJoined ? "Joined" : "Join Event"}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && filterType === null && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="calendar-outline" size={18} color="#3B82F6" />
              <Text style={styles.sectionTitle}>Upcoming Events</Text>
            </View>
            <View style={styles.upcomingGrid}>
              {upcomingEvents.map((event) => (
                <View key={event.id} style={styles.upcomingCard}>
                  {event.image && <Image source={{ uri: event.image }} style={styles.upcomingImage} />}
                  <View style={styles.upcomingContent}>
                    <Text style={styles.upcomingTitle} numberOfLines={2}>
                      {event.title}
                    </Text>
                    <Text style={styles.upcomingDate}>Starts {new Date(event.startDate).toLocaleDateString()}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Filtered Events */}
        {filterType !== null && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="filter" size={18} color="#3B82F6" />
              <Text style={styles.sectionTitle}>{filterType.charAt(0).toUpperCase() + filterType.slice(1)} Events</Text>
            </View>
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <View key={event.id} style={styles.eventCard}>
                  {event.image && <Image source={{ uri: event.image }} style={styles.eventImage} />}
                  <View style={styles.eventContent}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventDescription} numberOfLines={2}>
                      {event.description}
                    </Text>
                    <TouchableOpacity
                      style={[styles.joinButton, event.isJoined && styles.joinButtonJoined]}
                      onPress={() => handleJoinEvent(event.id)}
                      disabled={event.isJoined}
                    >
                      <Text style={styles.joinButtonText}>{event.isJoined ? "Joined" : "Join Event"}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>No {filterType} events found.</Text>
            )}
          </View>
        )}

        {/* All Events fallback */}
        {filterType === null && activeEvents.length === 0 && upcomingEvents.length === 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Events</Text>
            {events.length > 0 ? (
              events.map((event) => (
                <View key={event.id} style={styles.eventCard}>
                  <View style={styles.eventContent}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventDescription}>{event.description}</Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>No events available at this time. Check back later!</Text>
            )}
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
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#1E40AF",
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  filters: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxHeight: 60,
  },
  filterButton: {
    backgroundColor: "#374151",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: "#3B82F6",
  },
  filterText: {
    color: "#D1D5DB",
    fontSize: 14,
  },
  filterTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  content: {
    padding: 16,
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
  eventCard: {
    backgroundColor: "#1F2937",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
  },
  eventImage: {
    width: "100%",
    height: 160,
  },
  eventContent: {
    padding: 16,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  eventDescription: {
    fontSize: 14,
    color: "#D1D5DB",
    marginBottom: 12,
    lineHeight: 20,
  },
  eventMeta: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 12,
  },
  eventMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  eventMetaText: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  joinButton: {
    backgroundColor: "#3B82F6",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  joinButtonJoined: {
    backgroundColor: "#374151",
  },
  joinButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  upcomingGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  upcomingCard: {
    width: "48%",
    backgroundColor: "#1F2937",
    borderRadius: 12,
    overflow: "hidden",
  },
  upcomingImage: {
    width: "100%",
    height: 100,
  },
  upcomingContent: {
    padding: 12,
  },
  upcomingTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  upcomingDate: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  emptyText: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
    paddingVertical: 32,
  },
})

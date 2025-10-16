import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";

export default function MusicProfilePage() {
  const [activeTab, setActiveTab] = useState("playlists");

  const playlists = [
    {
      id: 1,
      title: "Chill Vibes",
      songs: 42,
      image:
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300",
    },
    {
      id: 2,
      title: "Workout Mix",
      songs: 38,
      image:
        "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300",
    },
    {
      id: 3,
      title: "Morning Coffee",
      songs: 25,
      image:
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300",
    },
    {
      id: 4,
      title: "Late Night",
      songs: 31,
      image:
        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300",
    },
  ];

  const recentlyPlayed = [
    {
      id: 1,
      title: "Blinding Lights",
      artist: "The Weeknd",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300",
    },
    {
      id: 2,
      title: "Levitating",
      artist: "Dua Lipa",
      image:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300",
    },
    {
      id: 3,
      title: "Save Your Tears",
      artist: "The Weeknd",
      image:
        "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300",
    },
  ];

  const albums = [
    {
      id: 1,
      title: "Chill Vibes",
      songs: 42,
      image:
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300",
    },
    {
      id: 2,
      title: "Workout Mix",
      songs: 38,
      image:
        "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300",
    },
    {
      id: 3,
      title: "Morning Coffee",
      songs: 25,
      image:
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300",
    },
    {
      id: 4,
      title: "Late Night",
      songs: 31,
      image:
        "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300",
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.profileImageContainer}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300",
              }}
              style={styles.profileImage}
            />
          </View>
          <Text style={styles.username}>Alex Morgan</Text>
          <Text style={styles.handle}>@alexmorgan</Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>127</Text>
              <Text style={styles.statLabel}>Playlists</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>2.4K</Text>
              <Text style={styles.statLabel}>Songs</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>890</Text>
              <Text style={styles.statLabel}>Albums</Text>
            </View>
          </View>

          {/* Edit Profile Button */}
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "playlists" && styles.activeTab]}
            onPress={() => setActiveTab("playlists")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "playlists" && styles.activeTabText,
              ]}
            >
              Playlists
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === "albums" && styles.activeTab]}
            onPress={() => setActiveTab("albums")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "albums" && styles.activeTabText,
              ]}
            >
              Albums
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === "recent" && styles.activeTab]}
            onPress={() => setActiveTab("recent")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "recent" && styles.activeTabText,
              ]}
            >
              Recently Played
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {activeTab === "playlists" ? (
            <View style={styles.playlistGrid}>
              {playlists.map((playlist) => (
                <TouchableOpacity key={playlist.id} style={styles.playlistCard}>
                  <Image
                    source={{ uri: playlist.image }}
                    style={styles.playlistImage}
                  />
                  <Text style={styles.playlistTitle} numberOfLines={1}>
                    {playlist.title}
                  </Text>
                  <Text style={styles.playlistSongs}>
                    {playlist.songs} songs
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            null
          )}
         
          {activeTab === "albums" ? (
            <View style={styles.playlistGrid}>
              {albums.map((album) => (
                <TouchableOpacity key={album.id} style={styles.playlistCard}>
                  <Image
                    source={{ uri: album.image }}
                    style={styles.playlistImage}
                  />
                  <Text style={styles.playlistTitle} numberOfLines={1}>
                    {album.title}
                  </Text>
                  <Text style={styles.playlistSongs}>{album.songs} songs</Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
          <View style={styles.recentList}>
              {recentlyPlayed.map((song) => (
                <TouchableOpacity key={song.id} style={styles.songCard}>
                  <Image
                    source={{ uri: song.image }}
                    style={styles.songImage}
                  />
                  <View style={styles.songInfo}>
                    <Text style={styles.songTitle} numberOfLines={1}>
                      {song.title}
                    </Text>
                    <Text style={styles.songArtist} numberOfLines={1}>
                      {song.artist}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) }
       
          
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  profileImageContainer: {
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  username: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  handle: {
    fontSize: 16,
    color: "#999",
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  stat: {
    alignItems: "center",
    paddingHorizontal: 24,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: "#999",
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#333",
  },
  editButton: {
    backgroundColor: "#1c1c1e",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 20,
  },
  editButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#1c1c1e",
    marginHorizontal: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#fff",
  },
  tabText: {
    fontSize: 16,
    color: "#999",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#fff",
    fontWeight: "600",
  },
  content: {
    padding: 20,
  },
  playlistGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  playlistCard: {
    width: "48%",
    marginBottom: 24,
  },
  playlistImage: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 8,
    marginBottom: 8,
  },
  playlistTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 2,
  },
  playlistSongs: {
    fontSize: 14,
    color: "#999",
  },
  recentList: {
    gap: 12,
  },
  songCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1c1c1e",
    borderRadius: 8,
    padding: 12,
  },
  songImage: {
    width: 56,
    height: 56,
    borderRadius: 6,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 14,
    color: "#999",
  },
});

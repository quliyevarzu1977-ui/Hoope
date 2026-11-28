import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
  StatusBar,
  Modal,
  Alert,
  Switch,
  SafeAreaView,
} from "react-native";

const COLORS = {
  bg: "#09080F",
  card: "#15121E",
  card2: "#1D1829",
  purple: "#A879FF",
  purple2: "#7144C6",
  white: "#FFFFFF",
  gray: "#A49BAC",
  line: "#30283D",
  pink: "#E5A4FF",
};

const MEMBERS = [
  { id: 1, name: "Member 01", username: "@member01", role: "Artist" },
  { id: 2, name: "Member 02", username: "@member02", role: "Artist" },
  { id: 3, name: "Member 03", username: "@member03", role: "Artist" },
  { id: 4, name: "Member 04", username: "@member04", role: "Artist" },
  { id: 5, name: "Member 05", username: "@member05", role: "Artist" },
];

const INITIAL_POSTS = [
  {
    id: 1,
    author: "HOPE OFFICIAL",
    username: "@hopeofficial",
    text: "Welcome to HOPE. A new world begins here. 💜",
    likes: 1280,
    liked: false,
    verified: true,
    time: "Just now",
  },
  {
    id: 2,
    author: "Member 01",
    username: "@member01",
    text: "Hello everyone! Thank you for being here. 💜",
    likes: 856,
    liked: false,
    verified: false,
    time: "1 hour ago",
  },
];

export default function App() {
  const [page, setPage] = useState("Home");
  const [isOwner, setIsOwner] = useState(true);
  const [username, setUsername] = useState("hopeowner");
  const [displayName, setDisplayName] = useState("HOPE OWNER");
  const [verified, setVerified] = useState(true);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [members, setMembers] = useState(MEMBERS);
  const [fans, setFans] = useState([]);
  const [groups, setGroups] = useState([
    { id: 1, name: "HOPE OFFICIAL", description: "Official community", members: 5 },
  ]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [postText, setPostText] = useState("");
  const [commentText, setCommentText] = useState("");
  const [newGroup, setNewGroup] = useState("");
  const [newGroupDescription, setNewGroupDescription] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newDisplayName, setNewDisplayName] = useState("");
  const [newMemberName, setNewMemberName] = useState("");
  const [notificationFilter, setNotificationFilter] = useState("All");
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Welcome to HOPE!", time: "Today", read: false },
    { id: 2, text: "HOPE OFFICIAL has published a post.", time: "Today", read: false },
  ]);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [showLiveModal, setShowLiveModal] = useState(false);
  const [showLogoModal, setShowLogoModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [commentPost, setCommentPost] = useState(null);
  const [comments, setComments] = useState({});
  const [logoText, setLogoText] = useState("HOPE");
  const [accentColor, setAccentColor] = useState(COLORS.purple);
  const [darkMode, setDarkMode] = useState(true);
  const [liveActive, setLiveActive] = useState(false);
  const [liveTitle, setLiveTitle] = useState("");
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [selectedChat, setSelectedChat] = useState(null);
  const [bio, setBio] = useState("Welcome to my HOPE profile 💜");
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const bg = darkMode ? COLORS.bg : "#F5F1FA";
  const card = darkMode ? COLORS.card : "#FFFFFF";
  const foreground = darkMode ? COLORS.white : "#21182D";
  const secondary = darkMode ? COLORS.gray : "#796D83";

  const notify = (text) => {
    setNotifications((old) => [
      { id: Date.now(), text, time: "Just now", read: false },
      ...old,
    ]);
  };

  const toggleLike = (id) => {
    setPosts((old) =>
      old.map((p) =>
        p.id === id
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p
      )
    );
  };

  const publishPost = () => {
    if (!postText.trim()) return;

    const post = {
      id: Date.now(),
      author: displayName,
      username: "@" + username,
      text: postText.trim(),
      likes: 0,
      liked: false,
      verified,
      time: "Just now",
    };

    setPosts((old) => [post, ...old]);
    setPostText("");
    setShowPostModal(false);
    notify(displayName + " published a new post.");
  };

  const publishComment = () => {
    if (!commentText.trim() || !commentPost) return;

    setComments((old) => ({
      ...old,
      [commentPost.id]: [
        ...(old[commentPost.id] || []),
        {
          id: Date.now(),
          author: displayName,
          text: commentText.trim(),
        },
      ],
    }));

    setCommentText("");
    setShowCommentModal(false);
  };

  const createGroup = () => {
    if (!isOwner) {
      Alert.alert("Access denied", "Only the HOPE owner can create groups.");
      return;
    }

    if (!newGroup.trim()) return;

    setGroups((old) => [
      ...old,
      {
        id: Date.now(),
        name: newGroup.trim(),
        description: newGroupDescription.trim(),
        members: 0,
      },
    ]);

    setNewGroup("");
    setNewGroupDescription("");
    setShowGroupModal(false);
    notify("A new official group has been created.");
  };

  const addMember = () => {
    if (!isOwner) return;
    if (!newMemberName.trim()) return;

    setMembers((old) => [
      ...old,
      {
        id: Date.now(),
        name: newMemberName.trim(),
        username: "@" + newMemberName.trim().toLowerCase().replace(/\s/g, ""),
        role: "Artist",
      },
    ]);

    setNewMemberName("");
    setShowMemberModal(false);
    notify("A new artist has been added.");
  };

  const toggleVerification = (id) => {
    if (!isOwner) return;

    setFans((old) =>
      old.map((f) =>
        f.id === id ? { ...f, verified: !f.verified } : f
      )
    );
  };

  const addFan = () => {
    if (!newDisplayName.trim() || !newUsername.trim()) {
      Alert.alert("Missing information", "Enter a name and username.");
      return;
    }

    const fan = {
      id: Date.now(),
      name: newDisplayName.trim(),
      username: "@" + newUsername.trim().replace("@", ""),
      verified: false,
      role: "Fan",
    };

    setFans((old) => [...old, fan]);
    setNewDisplayName("");
    setNewUsername("");
    setIsOwner(false);
    setDisplayName(fan.name);
    setUsername(fan.username.replace("@", ""));
    setVerified(false);
    setPage("Home");
    notify(fan.name + " joined HOPE!");
  };

  const startLive = () => {
    if (!isOwner) {
      Alert.alert("Access denied", "Only authorized artists can start an official LIVE.");
      return;
    }

    if (!liveTitle.trim()) {
      Alert.alert("LIVE", "Enter a LIVE title first.");
      return;
    }

    setLiveActive(true);
    setShowLiveModal(false);
    notify("HOPE is now LIVE!");
  };

  const sendMessage = () => {
    if (!messageText.trim()) return;

    setMessages((old) => [
      ...old,
      {
        id: Date.now(),
        sender: displayName,
        receiver: selectedChat,
        text: messageText.trim(),
      },
    ]);

    setMessageText("");
  };

  const changePage = (name) => {
    setPage(name);
    setSelectedMember(null);
    setSelectedUser(null);
  };

  const Header = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.logoArea}
        onPress={() => changePage("Home")}
      >
        <View style={[styles.logoCircle, { borderColor: accentColor }]}>
          <Text style={[styles.logoText, { color: accentColor }]}>
            {logoText}
          </Text>
        </View>
      </TouchableOpacity>

      <View style={{ flex: 1 }}>
        <Text style={[styles.headerTitle, { color: foreground }]}>
          {logoText}
        </Text>
        <Text style={[styles.headerSubtitle, { color: secondary }]}>
          OFFICIAL COMMUNITY
        </Text>
      </View>

      <TouchableOpacity
        style={styles.headerIcon}
        onPress={() => setShowSearch(!showSearch)}
      >
        <Text style={{ color: foreground, fontSize: 21 }}>⌕</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.headerIcon}
        onPress={() => changePage("Notifications")}
      >
        <Text style={{ color: foreground, fontSize: 20 }}>♧</Text>
        {notifications.some((n) => !n.read) && (
          <View style={styles.notificationDot} />
        )}
      </TouchableOpacity>
    </View>
  );

  const Verified = () => (
    <Text style={{ color: "#62AFFF", fontWeight: "900", fontSize: 14 }}>
      {" "}✓
    </Text>
  );

  const PostCard = ({ post }) => (
    <View style={[styles.postCard, { backgroundColor: card }]}>
      <TouchableOpacity
        style={styles.postAuthor}
        onPress={() => {
          setSelectedUser(post);
          setShowProfileModal(true);
        }}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {post.author.substring(0, 1).toUpperCase()}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={[styles.authorName, { color: foreground }]}>
              {post.author}
            </Text>
            {post.verified && <Verified />}
          </View>
          <Text style={{ color: secondary, fontSize: 11 }}>
            {post.username} · {post.time}
          </Text>
        </View>

        <Text style={{ color: secondary, fontSize: 22 }}>···</Text>
      </TouchableOpacity>

      <Text style={[styles.postText, { color: foreground }]}>
        {post.text}
      </Text>

      <View style={styles.postStats}>
        <Text style={{ color: secondary, fontSize: 12 }}>
          {post.likes.toLocaleString()} likes
        </Text>
        <Text style={{ color: secondary, fontSize: 12 }}>
          {(comments[post.id] || []).length} comments
        </Text>
      </View>

      <View style={styles.postActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => toggleLike(post.id)}
        >
          <Text style={{ color: post.liked ? "#F27BAF" : secondary }}>
            {post.liked ? "♥ Liked" : "♡ Like"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            setCommentPost(post);
            setShowCommentModal(true);
          }}
        >
          <Text style={{ color: secondary }}>◯ Comment</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() =>
            Alert.alert("Share", "Sharing can be connected to the native share system.")
          }
        >
          <Text style={{ color: secondary }}>↗ Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const SectionTitle = ({ children, action, onPress }) => (
    <View style={styles.sectionTitleRow}>
      <Text style={[styles.sectionTitle, { color: foreground }]}>
        {children}
      </Text>
      {action && (
        <TouchableOpacity onPress={onPress}>
          <Text style={{ color: accentColor, fontWeight: "700" }}>
            {action}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const PrimaryButton = ({ title, onPress }) => (
    <TouchableOpacity
      style={[styles.primaryButton, { backgroundColor: accentColor }]}
      onPress={onPress}
    >
      <Text style={styles.primaryButtonText}>{title}</Text>
    </TouchableOpacity>
  );

  const HomeScreen = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.heroGlow} />
        <Text style={styles.heroSmall}>WELCOME TO</Text>
        <Text style={styles.heroTitle}>{logoText}</Text>
        <Text style={styles.heroDescription}>
          One community. Five artists. Endless possibilities.
        </Text>
        <View style={styles.heroLine} />
        <Text style={styles.heroFooter}>A PLACE WHERE EVERYONE BELONGS</Text>
      </View>

      <View style={styles.quickStats}>
        <View style={[styles.statBox, { backgroundColor: card }]}>
          <Text style={[styles.statNumber, { color: accentColor }]}>
            {members.length}
          </Text>
          <Text style={{ color: secondary, fontSize: 11 }}>ARTISTS</Text>
        </View>

        <View style={[styles.statBox, { backgroundColor: card }]}>
          <Text style={[styles.statNumber, { color: accentColor }]}>
            {fans.length}
          </Text>
          <Text style={{ color: secondary, fontSize: 11 }}>FANS</Text>
        </View>

        <View style={[styles.statBox, { backgroundColor: card }]}>
          <Text style={[styles.statNumber, { color: accentColor }]}>
            {groups.length}
          </Text>
          <Text style={{ color: secondary, fontSize: 11 }}>GROUPS</Text>
        </View>
      </View>

      <SectionTitle
        action="See all"
        onPress={() => changePage("Artist")}
      >
        OFFICIAL ARTISTS
      </SectionTitle>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {members.map((member) => (
          <TouchableOpacity
            key={member.id}
            style={[styles.artistCard, { backgroundColor: card }]}
            onPress={() => setSelectedMember(member)}
          >
            <View style={styles.artistAvatar}>
              <Text style={styles.artistAvatarText}>
                {member.name.substring(0, 1)}
              </Text>
            </View>
            <Text style={[styles.artistName, { color: foreground }]}>
              {member.name}
            </Text>
            <Text style={{ color: secondary, fontSize: 11 }}>
              {member.username}
            </Text>
            <Text style={{ color: accentColor, fontSize: 10, marginTop: 5 }}>
              OFFICIAL ARTIST
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <SectionTitle
        action="Community"
        onPress={() => changePage("Community")}
      >
        COMMUNITY
      </SectionTitle>

      <TouchableOpacity
        style={[styles.communityBanner, { backgroundColor: card }]}
        onPress={() => changePage("Community")}
      >
        <Text style={{ color: accentColor, fontSize: 24 }}>✦</Text>
        <View style={{ flex: 1 }}>
          <Text style={[styles.authorName, { color: foreground }]}>
            HOPE COMMUNITY
          </Text>
          <Text style={{ color: secondary, fontSize: 12 }}>
            Meet fans, share moments and connect.
          </Text>
        </View>
        <Text style={{ color: accentColor, fontSize: 20 }}>›</Text>
      </TouchableOpacity>

      <SectionTitle>RECENT POSTS</SectionTitle>

      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      <View style={{ height: 30 }} />
    </ScrollView>
  );  const ArtistScreen = () => (
    <ScrollView>
      <View style={styles.pageIntro}>
        <Text style={[styles.pageTitle, { color: foreground }]}>
          Artists
        </Text>
        <Text style={{ color: secondary }}>
          Meet the official five members of HOPE.
        </Text>
      </View>

      {members.map((member) => (
        <TouchableOpacity
          key={member.id}
          style={[styles.memberRow, { backgroundColor: card }]}
          onPress={() => setSelectedMember(member)}
        >
          <View style={styles.artistAvatar}>
            <Text style={styles.artistAvatarText}>
              {member.name.substring(0, 1)}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.authorName, { color: foreground }]}>
              {member.name}
            </Text>
            <Text style={{ color: secondary, fontSize: 12 }}>
              {member.username}
            </Text>
            <Text style={{ color: accentColor, fontSize: 10 }}>
              OFFICIAL ARTIST
            </Text>
          </View>
          <Text style={{ color: accentColor, fontSize: 24 }}>›</Text>
        </TouchableOpacity>
      ))}

      {isOwner && (
        <PrimaryButton
          title="+ ADD ARTIST"
          onPress={() => setShowMemberModal(true)}
        />
      )}
    </ScrollView>
  );

  const CommunityScreen = () => (
    <ScrollView>
      <View style={styles.pageIntro}>
        <Text style={[styles.pageTitle, { color: foreground }]}>
          Community
        </Text>
        <Text style={{ color: secondary }}>
          Your space. Your people. Your HOPE.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.writePost, { backgroundColor: card }]}
        onPress={() => setShowPostModal(true)}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {displayName.substring(0, 1)}
          </Text>
        </View>
        <Text style={{ color: secondary, flex: 1 }}>
          What's happening?
        </Text>
        <Text style={{ color: accentColor, fontSize: 22 }}>＋</Text>
      </TouchableOpacity>

      <SectionTitle>OFFICIAL GROUPS</SectionTitle>

      {groups.map((group) => (
        <View
          key={group.id}
          style={[styles.groupCard, { backgroundColor: card }]}
        >
          <View style={styles.groupIcon}>
            <Text style={{ color: accentColor, fontSize: 22 }}>✦</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.authorName, { color: foreground }]}>
              {group.name}
            </Text>
            <Text style={{ color: secondary, fontSize: 12 }}>
              {group.description}
            </Text>
            <Text style={{ color: secondary, fontSize: 11 }}>
              {group.members} members
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => Alert.alert(group.name, "Welcome to this community!")}
          >
            <Text style={{ color: accentColor }}>Open ›</Text>
          </TouchableOpacity>
        </View>
      ))}

      {isOwner ? (
        <PrimaryButton
          title="+ CREATE OFFICIAL GROUP"
          onPress={() => setShowGroupModal(true)}
        />
      ) : (
        <Text style={styles.infoText}>
          Official groups can only be created by the HOPE owner.
        </Text>
      )}

      <SectionTitle>COMMUNITY POSTS</SectionTitle>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ScrollView>
  );

  const LiveScreen = () => (
    <ScrollView>
      <View style={styles.pageIntro}>
        <Text style={[styles.pageTitle, { color: foreground }]}>LIVE</Text>
        <Text style={{ color: secondary }}>
          Live moments from HOPE.
        </Text>
      </View>

      <View style={[styles.liveCard, { backgroundColor: card }]}>
        <View style={styles.liveCircle}>
          <Text style={{ fontSize: 45, color: accentColor }}>◉</Text>
        </View>

        <Text style={[styles.pageTitle, { color: foreground }]}>
          {liveActive ? "HOPE IS LIVE" : "LIVE WITH HOPE"}
        </Text>

        <Text style={{ color: secondary, textAlign: "center" }}>
          {liveActive
            ? liveTitle
            : "Be part of special moments with your favorite artists."}
        </Text>

        {liveActive && (
          <View style={styles.liveBadge}>
            <Text style={{ color: "#FFFFFF", fontWeight: "900" }}>
              ● LIVE
            </Text>
          </View>
        )}

        {isOwner && (
          <PrimaryButton
            title={liveActive ? "END LIVE" : "START LIVE"}
            onPress={() => {
              if (liveActive) {
                setLiveActive(false);
                notify("HOPE LIVE has ended.");
              } else {
                setShowLiveModal(true);
              }
            }}
          />
        )}
      </View>

      <Text style={styles.infoText}>
        Real-time video broadcasting requires a video streaming service and
        server integration.
      </Text>
    </ScrollView>
  );

  const MessagesScreen = () => (
    <ScrollView>
      <View style={styles.pageIntro}>
        <Text style={[styles.pageTitle, { color: foreground }]}>
          Messages
        </Text>
        <Text style={{ color: secondary }}>
          Your conversations.
        </Text>
      </View>

      {selectedChat ? (
        <View>
          <TouchableOpacity
            onPress={() => setSelectedChat(null)}
            style={{ padding: 12 }}
          >
            <Text style={{ color: accentColor }}>‹ Back to conversations</Text>
          </TouchableOpacity>

          <View style={[styles.chatBox, { backgroundColor: card }]}>
            <Text style={{ color: foreground, fontWeight: "800" }}>
              {selectedChat}
            </Text>

            <ScrollView style={{ height: 300, marginTop: 15 }}>
              {messages
                .filter(
                  (m) =>
                    m.receiver === selectedChat ||
                    (m.sender === selectedChat && m.receiver === displayName)
                )
                .map((m) => (
                  <View key={m.id} style={styles.messageBubble}>
                    <Text style={{ color: foreground, fontSize: 12 }}>
                      {m.sender}
                    </Text>
                    <Text style={{ color: foreground }}>{m.text}</Text>
                  </View>
                ))}
            </ScrollView>

            <View style={styles.inputRow}>
              <TextInput
                value={messageText}
                onChangeText={setMessageText}
                placeholder="Write a message..."
                placeholderTextColor={secondary}
                style={[styles.input, { color: foreground, flex: 1 }]}
              />
              <TouchableOpacity onPress={sendMessage}>
                <Text style={{ color: accentColor, fontSize: 20 }}>➤</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ) : (
        <>
          {[...members, ...fans].map((person) => (
            <TouchableOpacity
              key={person.id}
              style={[styles.memberRow, { backgroundColor: card }]}
              onPress={() => setSelectedChat(person.name)}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {person.name.substring(0, 1)}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.authorName, { color: foreground }]}>
                  {person.name}
                  {person.verified && <Verified />}
                </Text>
                <Text style={{ color: secondary, fontSize: 12 }}>
                  {person.username}
                </Text>
              </View>
              <Text style={{ color: accentColor }}>Message ›</Text>
            </TouchableOpacity>
          ))}
        </>
      )}

      <Text style={styles.infoText}>
        Messages in this prototype are stored only in the current app session.
        Private, cross-device messaging needs a backend.
      </Text>
    </ScrollView>
  );

  const NotificationsScreen = () => {
    const filtered = notifications.filter((n) =>
      notificationFilter === "All"
        ? true
        : notificationFilter === "Unread"
        ? !n.read
        : n.read
    );

    return (
      <ScrollView>
        <View style={styles.pageIntro}>
          <Text style={[styles.pageTitle, { color: foreground }]}>
            Notifications
          </Text>
          <Text style={{ color: secondary }}>
            Stay updated with HOPE.
          </Text>
        </View>

        <View style={styles.filterRow}>
          {["All", "Unread", "Read"].map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setNotificationFilter(f)}
              style={[
                styles.filterButton,
                {
                  backgroundColor:
                    notificationFilter === f ? accentColor : card,
                },
              ]}
            >
              <Text
                style={{
                  color:
                    notificationFilter === f ? "#FFFFFF" : secondary,
                }}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.map((n) => (
          <TouchableOpacity
            key={n.id}
            style={[
              styles.notificationCard,
              { backgroundColor: card },
            ]}
            onPress={() =>
              setNotifications((old) =>
                old.map((x) =>
                  x.id === n.id ? { ...x, read: true } : x
                )
              )
            }
          >
            <View style={styles.notificationIcon}>
              <Text style={{ color: accentColor, fontSize: 20 }}>✦</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: foreground }}>{n.text}</Text>
              <Text style={{ color: secondary, fontSize: 11 }}>
                {n.time}
              </Text>
            </View>
            {!n.read && <View style={styles.notificationDot} />}
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={() =>
            setNotifications((old) =>
              old.map((n) => ({ ...n, read: true }))
            )
          }
          style={{ padding: 15 }}
        >
          <Text style={{ color: accentColor, textAlign: "center" }}>
            Mark all as read
          </Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  const ProfileScreen = () => (
    <ScrollView>
      <View style={styles.profileHeader}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>
            {displayName.substring(0, 1)}
          </Text>
        </View>

        <Text style={[styles.pageTitle, { color: foreground }]}>
          {displayName}
          {verified && <Verified />}
        </Text>

        <Text style={{ color: secondary }}>@{username}</Text>

        <Text style={{ color: secondary, marginTop: 12, textAlign: "center" }}>
          {bio}
        </Text>

        <View style={styles.profileStats}>
          <View>
            <Text style={[styles.statNumber, { color: accentColor }]}>
              {posts.filter((p) => p.username === "@" + username).length}
            </Text>
            <Text style={{ color: secondary, fontSize: 11 }}>POSTS</Text>
          </View>

          <View>
            <Text style={[styles.statNumber, { color: accentColor }]}>
              {fans.length}
            </Text>
            <Text style={{ color: secondary, fontSize: 11 }}>FANS</Text>
          </View>
        </View>
      </View>

      <PrimaryButton
        title="EDIT PROFILE"
        onPress={() =>
          Alert.prompt
            ? Alert.prompt("Edit bio", "Enter your new bio.", setBio)
            : Alert.alert(
                "Edit profile",
                "Change your profile details in Settings."
              )
        }
      />

      <SectionTitle>MY POSTS</SectionTitle>

      {posts
        .filter((p) => p.username === "@" + username)
        .map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
    </ScrollView>
  );

  const SettingsScreen = () => (
    <ScrollView>
      <View style={styles.pageIntro}>
        <Text style={[styles.pageTitle, { color: foreground }]}>
          Settings
        </Text>
        <Text style={{ color: secondary }}>
          Customize your HOPE experience.
        </Text>
      </View>

      <View style={[styles.settingsCard, { backgroundColor: card }]}>
        <Text style={[styles.sectionTitle, { color: foreground }]}>
          ACCOUNT
        </Text>

        <Text style={styles.settingLabel}>Display name</Text>
        <TextInput
          style={[styles.input, { color: foreground }]}
          value={displayName}
          onChangeText={setDisplayName}
        />

        <Text style={styles.settingLabel}>Username</Text>
        <TextInput
          style={[styles.input, { color: foreground }]}
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <Text style={styles.settingLabel}>Bio</Text>
        <TextInput
          style={[styles.input, { color: foreground }]}
          value={bio}
          onChangeText={setBio}
        />
      </View>

      <View style={[styles.settingsCard, { backgroundColor: card }]}>
        <Text style={[styles.sectionTitle, { color: foreground }]}>
          APPEARANCE
        </Text>

        <View style={styles.settingRow}>
          <Text style={{ color: foreground }}>Dark mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ true: accentColor }}
          />
        </View>

        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => setShowLogoModal(true)}
        >
          <Text style={{ color: foreground }}>Customize HOPE logo</Text>
          <Text style={{ color: accentColor }}>›</Text>
        </TouchableOpacity>

        <Text style={styles.settingLabel}>Accent color</Text>

        <View style={{ flexDirection: "row", gap: 15 }}>
          {["#A879FF", "#E5A4FF", "#7E9EFF", "#FF80B5", "#65D6BD"].map(
            (color) => (
              <TouchableOpacity
                key={color}
                onPress={() => setAccentColor(color)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 20,
                  backgroundColor: color,
                  borderWidth: accentColor === color ? 3 : 0,
                  borderColor: "#FFFFFF",
                }}
              />
            )
          )}
        </View>
      </View>

      <View style={[styles.settingsCard, { backgroundColor: card }]}>
        <Text style={[styles.sectionTitle, { color: foreground }]}>
          ACCOUNT TYPE
        </Text>

        <Text style={{ color: secondary, marginBottom: 10 }}>
          Current account: {isOwner ? "OWNER" : "FAN"}
        </Text>

        <TouchableOpacity
          onPress={() => {
            if (isOwner) {
              Alert.alert(
                "Owner account",
                "The owner account cannot be changed into a fan account in this demo."
              );
            } else {
              Alert.alert(
                "Account",
                "Fan accounts are separate from the owner account."
              );
            }
          }}
        >
          <Text style={{ color: accentColor }}>
            Account information ›
          </Text>
        </TouchableOpacity>
      </View>

      {isOwner && (
        <PrimaryButton
          title="OPEN OWNER PANEL"
          onPress={() => changePage("Owner Panel")}
        />
      )}

      <TouchableOpacity
        style={{ padding: 20 }}
        onPress={() => {
          setIsOwner(false);
          setPage("Home");
          setVerified(false);
          notify("You switched to the fan demo account.");
        }}
      >
        <Text style={{ color: "#E58C9F", textAlign: "center" }}>
          Switch to fan demo
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );

  const OwnerPanel = () => (
    <ScrollView>
      <View style={styles.pageIntro}>
        <Text style={[styles.pageTitle, { color: foreground }]}>
          OWNER PANEL
        </Text>
        <Text style={{ color: secondary }}>
          HOPE administration center.
        </Text>
      </View>

      <View style={styles.ownerBanner}>
        <Text style={{ fontSize: 28, color: accentColor }}>♛</Text>
        <Text style={styles.ownerBannerTitle}>HOPE OWNER</Text>
        <Text style={{ color: "#D3C6E9", fontSize: 12 }}>
          Full administrative interface
        </Text>
      </View>

      <View style={styles.ownerStats}>
        {[
          ["ARTISTS", members.length],
          ["FANS", fans.length],
          ["GROUPS", groups.length],
          ["POSTS", posts.length],
        ].map(([label, value]) => (
          <View
            key={label}
            style={[styles.ownerStat, { backgroundColor: card }]}
          >
            <Text style={{ color: accentColor, fontSize: 24, fontWeight: "900" }}>
              {value}
            </Text>
            <Text style={{ color: secondary, fontSize: 10 }}>{label}</Text>
          </View>
        ))}
      </View>

      <SectionTitle>MANAGEMENT</SectionTitle>

      <TouchableOpacity
        style={[styles.ownerOption, { backgroundColor: card }]}
        onPress={() => setShowMemberModal(true)}
      >
        <Text style={styles.ownerOptionIcon}>✦</Text>
        <View style={{ flex: 1 }}>
          <Text style={{ color: foreground, fontWeight: "800" }}>
            Manage artists
          </Text>
          <Text style={{ color: secondary, fontSize: 11 }}>
            Add official artists to HOPE.
          </Text>
        </View>
        <Text style={{ color: accentColor }}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.ownerOption, { backgroundColor: card }]}
        onPress={() => setShowGroupModal(true)}
      >
        <Text style={styles.ownerOptionIcon}>▣</Text>
        <View style={{ flex: 1 }}>
          <Text style={{ color: foreground, fontWeight: "800" }}>
            Create groups
          </Text>
          <Text style={{ color: secondary, fontSize: 11 }}>
            Only the owner can create official groups.
          </Text>
        </View>
        <Text style={{ color: accentColor }}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.ownerOption, { backgroundColor: card }]}
        onPress={() => setShowPostModal(true)}
      >
        <Text style={styles.ownerOptionIcon}>✎</Text>
        <View style={{ flex: 1 }}>
          <Text style={{ color: foreground, fontWeight: "800" }}>
            Publish official post
          </Text>
          <Text style={{ color: secondary, fontSize: 11 }}>
            Publish announcements and updates.
          </Text>
        </View>
        <Text style={{ color: accentColor }}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.ownerOption, { backgroundColor: card }]}
        onPress={() => setShowLogoModal(true)}
      >
        <Text style={styles.ownerOptionIcon}>◈</Text>
        <View style={{ flex: 1 }}>
          <Text style={{ color: foreground, fontWeight: "800" }}>
            Logo and design
          </Text>
          <Text style={{ color: secondary, fontSize: 11 }}>
            Change the logo text and appearance.
          </Text>
        </View>
        <Text style={{ color: accentColor }}>›</Text>
      </TouchableOpacity>

      <SectionTitle>VERIFICATION MANAGEMENT</SectionTitle>

      <Text style={styles.infoText}>
        The owner controls verified status. A real verification system must
        enforce these permissions on the server.
      </Text>

      {fans.map((fan) => (
        <View
          key={fan.id}
          style={[styles.memberRow, { backgroundColor: card }]}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {fan.name.substring(0, 1)}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{ color: foreground, fontWeight: "800" }}>
              {fan.name}
              {fan.verified && <Verified />}
            </Text>
            <Text style={{ color: secondary, fontSize: 11 }}>
              {fan.username}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => toggleVerification(fan.id)}
            style={[
              styles.verifyButton,
              {
                backgroundColor: fan.verified
                  ? "#253C58"
                  : "#30213F",
              },
            ]}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 11 }}>
              {fan.verified ? "Remove ✓" : "Verify"}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      <SectionTitle>ALL MEMBERS</SectionTitle>

      {[...members, ...fans].map((person) => (
        <View
          key={person.id}
          style={[styles.memberRow, { backgroundColor: card }]}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ color: foreground, fontWeight: "800" }}>
              {person.name}
              {person.verified && <Verified />}
            </Text>
            <Text style={{ color: secondary, fontSize: 11 }}>
              {person.username} · {person.role || "Fan"}
            </Text>
          </View>
        </View>
      ))}

      <View style={{ height: 30 }} />
    </ScrollView>
  );

  const pages = {
    Home: <HomeScreen />,
    Artist: <ArtistScreen />,
    Community: <CommunityScreen />,
    LIVE: <LiveScreen />,
    Messages: <MessagesScreen />,
    Notifications: <NotificationsScreen />,
    Profile: <ProfileScreen />,
    Settings: <SettingsScreen />,
    "Owner Panel": <OwnerPanel />,
  };

  const navItems = [
    { name: "Home", icon: "⌂" },
    { name: "Artist", icon: "✦" },
    { name: "Community", icon: "◎" },
    { name: "LIVE", icon: "◉" },
    { name: "Messages", icon: "✉" },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      <Header />

      {showSearch && (
        <TextInput
          style={[
            styles.searchInput,
            { color: foreground, backgroundColor: card },
          ]}
          placeholder="Search HOPE..."
          placeholderTextColor={secondary}
          value={search}
          onChangeText={setSearch}
        />
      )}

      <View style={{ flex: 1, paddingHorizontal: 16 }}>
        {selectedMember ? (
          <ScrollView>
            <TouchableOpacity
              onPress={() => setSelectedMember(null)}
              style={{ paddingVertical: 15 }}
            >
              <Text style={{ color: accentColor }}>‹ Back</Text>
            </TouchableOpacity>

            <View style={styles.profileHeader}>
              <View style={styles.profileAvatar}>
                <Text style={styles.profileAvatarText}>
                  {selectedMember.name.substring(0, 1)}
                </Text>
              </View>
              <Text style={[styles.pageTitle, { color: foreground }]}>
                {selectedMember.name}
              </Text>
              <Text style={{ color: secondary }}>
                {selectedMember.username}
              </Text>
              <Text style={{ color: accentColor, marginTop: 10 }}>
                OFFICIAL HOPE ARTIST
              </Text>
            </View>

            <PrimaryButton
              title="SEND MESSAGE"
              onPress={() => {
                setSelectedChat(selectedMember.name);
                setSelectedMember(null);
                setPage("Messages");
              }}
            />

            <SectionTitle>ARTIST POSTS</SectionTitle>

            {posts
              .filter((p) => p.username === selectedMember.username)
              .map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
          </ScrollView>
        ) : (
          pages[page] || <HomeScreen />
        )}
      </View>

      <View style={[styles.bottomNav, { backgroundColor: card }]}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.name}
            onPress={() => changePage(item.name)}
            style={styles.navItem}
          >
            <Text
              style={{
                color: page === item.name ? accentColor : secondary,
                fontSize: 21,
              }}
            >
              {item.icon}
            </Text>
            <Text
              style={{
                color: page === item.name ? accentColor : secondary,
                fontSize: 9,
                fontWeight: page === item.name ? "900" : "400",
              }}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={() => changePage("Profile")}
          style={styles.navItem}
        >
          <Text style={{ color: page === "Profile" ? accentColor : secondary, fontSize: 21 }}>
            ◉
          </Text>
          <Text style={{ color: page === "Profile" ? accentColor : secondary, fontSize: 9 }}>
            Profile
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => changePage("Settings")}
          style={styles.navItem}
        >
          <Text style={{ color: page === "Settings" ? accentColor : secondary, fontSize: 21 }}>
            ⚙
          </Text>
          <Text style={{ color: page === "Settings" ? accentColor : secondary, fontSize: 9 }}>
            Settings
          </Text>
        </TouchableOpacity>
      </View>      {/* CREATE POST */}

      <Modal visible={showPostModal} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={[styles.modalCard, { backgroundColor: card }]}>
            <Text style={[styles.modalTitle, { color: foreground }]}>
              Create a post
            </Text>

            <TextInput
              value={postText}
              onChangeText={setPostText}
              placeholder="Write something..."
              placeholderTextColor={secondary}
              multiline
              style={[styles.textArea, { color: foreground }]}
            />

            <PrimaryButton title="PUBLISH POST" onPress={publishPost} />

            <TouchableOpacity onPress={() => setShowPostModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* CREATE GROUP */}

      <Modal visible={showGroupModal} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={[styles.modalCard, { backgroundColor: card }]}>
            <Text style={[styles.modalTitle, { color: foreground }]}>
              Create official group
            </Text>

            <TextInput
              value={newGroup}
              onChangeText={setNewGroup}
              placeholder="Group name"
              placeholderTextColor={secondary}
              style={[styles.input, { color: foreground }]}
            />

            <TextInput
              value={newGroupDescription}
              onChangeText={setNewGroupDescription}
              placeholder="Group description"
              placeholderTextColor={secondary}
              style={[styles.input, { color: foreground }]}
            />

            <PrimaryButton title="CREATE GROUP" onPress={createGroup} />

            <TouchableOpacity onPress={() => setShowGroupModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ADD ARTIST */}

      <Modal visible={showMemberModal} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={[styles.modalCard, { backgroundColor: card }]}>
            <Text style={[styles.modalTitle, { color: foreground }]}>
              Add official artist
            </Text>

            <TextInput
              value={newMemberName}
              onChangeText={setNewMemberName}
              placeholder="Artist name"
              placeholderTextColor={secondary}
              style={[styles.input, { color: foreground }]}
            />

            <PrimaryButton title="ADD ARTIST" onPress={addMember} />

            <TouchableOpacity onPress={() => setShowMemberModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* COMMENTS */}

      <Modal visible={showCommentModal} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={[styles.modalCard, { backgroundColor: card }]}>
            <Text style={[styles.modalTitle, { color: foreground }]}>
              Comments
            </Text>

            <ScrollView style={{ maxHeight: 180 }}>
              {(comments[commentPost?.id] || []).map((c) => (
                <View key={c.id} style={styles.commentItem}>
                  <Text style={{ color: accentColor, fontWeight: "800" }}>
                    {c.author}
                  </Text>
                  <Text style={{ color: foreground }}>{c.text}</Text>
                </View>
              ))}
            </ScrollView>

            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder="Write a comment..."
              placeholderTextColor={secondary}
              style={[styles.input, { color: foreground }]}
            />

            <PrimaryButton title="SEND COMMENT" onPress={publishComment} />

            <TouchableOpacity onPress={() => setShowCommentModal(false)}>
              <Text style={styles.cancelText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* LIVE */}

      <Modal visible={showLiveModal} transparent animationType="fade">
        <View style={styles.modalBackground}>
          <View style={[styles.modalCard, { backgroundColor: card }]}>
            <Text style={[styles.modalTitle, { color: foreground }]}>
              Start HOPE LIVE
            </Text>

            <TextInput
              value={liveTitle}
              onChangeText={setLiveTitle}
              placeholder="LIVE title"
              placeholderTextColor={secondary}
              style={[styles.input, { color: foreground }]}
            />

            <PrimaryButton title="START" onPress={startLive} />

            <TouchableOpacity onPress={() => setShowLiveModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* LOGO CUSTOMIZATION */}

      <Modal visible={showLogoModal} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={[styles.modalCard, { backgroundColor: card }]}>
            <Text style={[styles.modalTitle, { color: foreground }]}>
              Customize HOPE
            </Text>

            <Text style={{ color: secondary }}>Logo text</Text>

            <TextInput
              value={logoText}
              onChangeText={setLogoText}
              placeholder="HOPE"
              placeholderTextColor={secondary}
              style={[styles.input, { color: foreground }]}
            />

            <Text style={{ color: secondary, marginTop: 12 }}>
              Preview
            </Text>

            <View style={{ alignItems: "center", padding: 15 }}>
              <Text style={{ color: accentColor, fontSize: 35, fontWeight: "900" }}>
                {logoText}
              </Text>
            </View>

            <PrimaryButton
              title="SAVE DESIGN"
              onPress={() => setShowLogoModal(false)}
            />

            <TouchableOpacity onPress={() => setShowLogoModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* PROFILE VIEW */}

      <Modal visible={showProfileModal} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={[styles.modalCard, { backgroundColor: card }]}>
            <Text style={[styles.modalTitle, { color: foreground }]}>
              Profile
            </Text>

            {selectedUser && (
              <>
                <View style={styles.profileAvatar}>
                  <Text style={styles.profileAvatarText}>
                    {selectedUser.author.substring(0, 1)}
                  </Text>
                </View>

                <Text style={[styles.authorName, { color: foreground, textAlign: "center" }]}>
                  {selectedUser.author}
                  {selectedUser.verified && <Verified />}
                </Text>

                <Text style={{ color: secondary, textAlign: "center" }}>
                  {selectedUser.username}
                </Text>

                <Text style={{ color: foreground, marginTop: 15 }}>
                  {selectedUser.text}
                </Text>
              </>
            )}

            <PrimaryButton
              title="CLOSE"
              onPress={() => setShowProfileModal(false)}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  logoArea: {
    marginRight: 12,
  },
  logoCircle: {
    width: 43,
    height: 43,
    borderWidth: 1.5,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontWeight: "900",
    fontSize: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: 3,
  },
  headerSubtitle: {
    fontSize: 8,
    letterSpacing: 2,
    marginTop: 2,
  },
  headerIcon: {
    width: 35,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  notificationDot: {
    position: "absolute",
    top: 7,
    right: 4,
    width: 7,
    height: 7,
    backgroundColor: "#FF628F",
    borderRadius: 10,
  },
  searchInput: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    borderRadius: 12,
  },
  hero: {
    backgroundColor: "#191027",
    borderRadius: 22,
    padding: 25,
    marginTop: 18,
    marginBottom: 18,
    overflow: "hidden",
    minHeight: 220,
    justifyContent: "center",
  },
  heroGlow: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#41216B",
    opacity: 0.4,
    right: -70,
    top: -60,
  },
  heroSmall: {
    color: "#C9B5E7",
    letterSpacing: 4,
    fontSize: 10,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 55,
    fontWeight: "900",
    letterSpacing: 8,
    marginTop: 10,
  },
  heroDescription: {
    color: "#D5C6E8",
    fontSize: 12,
    marginTop: 7,
  },
  heroLine: {
    height: 1,
    backgroundColor: "#8E67B8",
    marginTop: 20,
    width: "60%",
  },
  heroFooter: {
    color: "#C6A6E7",
    fontSize: 8,
    letterSpacing: 2,
    marginTop: 12,
  },
  quickStats: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    padding: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 25,
    fontWeight: "900",
  },
  sectionTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 22,
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 2,
  },
  artistCard: {
    width: 135,
    padding: 14,
    borderRadius: 17,
    marginRight: 10,
    alignItems: "center",
  },
  artistAvatar: {
    width: 75,
    height: 75,
    backgroundColor: "#332345",
    borderWidth: 1,
    borderColor: "#7856A2",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  artistAvatarText: {
    color: "#E4C6FF",
    fontSize: 29,
    fontWeight: "900",
  },
  artistName: {
    fontSize: 13,
    fontWeight: "800",
  },
  communityBanner: {
    borderRadius: 15,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  postCard: {
    borderRadius: 17,
    padding: 15,
    marginBottom: 13,
  },
  postAuthor: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 39,
    height: 39,
    borderRadius: 14,
    backgroundColor: "#49305D",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 16,
  },
  authorName: {
    fontWeight: "800",
    fontSize: 13,
  },
  postText: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 16,
    marginBottom: 15,
  },
  postStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    paddingTop: 12,
  },
  actionButton: {
    paddingVertical: 4,
  },
  pageIntro: {
    marginTop: 20,
    marginBottom: 20,
  },
  pageTitle: {
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: 1,
    marginBottom: 6,
  },
  memberRow: {
    padding: 14,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 12,
  },
  primaryButton: {
    borderRadius: 13,
    padding: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 13,
    marginBottom: 10,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 12,
    letterSpacing: 1,
  },
  writePost: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 15,
    gap: 12,
  },
  groupCard: {
    borderRadius: 15,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  groupIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#30213F",
    justifyContent: "center",
    alignItems: "center",
  },
  infoText: {
    color: "#95889F",
    fontSize: 11,
    lineHeight: 18,
    marginTop: 12,
    marginBottom: 12,
  },
  liveCard: {
    minHeight: 350,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    gap: 15,
  },
  liveCircle: {
    width: 110,
    height: 110,
    borderRadius: 60,
    backgroundColor: "#2B1C3B",
    justifyContent: "center",
    alignItems: "center",
  },
  liveBadge: {
    backgroundColor: "#E84970",
    borderRadius: 7,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  filterRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  filterButton: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
  },
  notificationCard: {
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 9,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#30213F",
    justifyContent: "center",
    alignItems: "center",
  },
  profileHeader: {
    alignItems: "center",
    paddingVertical: 30,
  },
  profileAvatar: {
    width: 105,
    height: 105,
    borderRadius: 35,
    backgroundColor: "#39234E",
    borderWidth: 2,
    borderColor: "#9568C8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },
  profileAvatarText: {
    fontSize: 43,
    fontWeight: "900",
    color: "#E8D3FF",
  },
  profileStats: {
    flexDirection: "row",
    gap: 55,
    marginTop: 25,
    alignItems: "center",
  },
  settingsCard: {
    borderRadius: 16,
    padding: 17,
    marginBottom: 13,
  },
  settingLabel: {
    color: "#A99BB7",
    fontSize: 12,
    marginTop: 15,
    marginBottom: 7,
  },
  input: {
    backgroundColor: "rgba(128,105,151,0.10)",
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 11,
    padding: 12,
    fontSize: 13,
    marginBottom: 9,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  ownerBanner: {
    backgroundColor: "#21152F",
    borderWidth: 1,
    borderColor: "#614282",
    padding: 22,
    borderRadius: 18,
    alignItems: "center",
  },
  ownerBannerTitle: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 19,
    letterSpacing: 3,
    marginVertical: 8,
  },
  ownerStats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginTop: 15,
  },
  ownerStat: {
    width: "48%",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  ownerOption: {
    padding: 15,
    borderRadius: 14,
    marginBottom: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  ownerOptionIcon: {
    color: "#B78AFF",
    fontSize: 23,
  },
  verifyButton: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 9,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    minHeight: 62,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    paddingBottom: 4,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: 3,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.78)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    padding: 22,
    borderRadius: 20,
    maxHeight: "85%",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 17,
  },
  textArea: {
    backgroundColor: "rgba(128,105,151,0.10)",
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    padding: 14,
    minHeight: 120,
    textAlignVertical: "top",
    marginBottom: 10,
  },
  cancelText: {
    color: "#AD9CBF",
    textAlign: "center",
    padding: 14,
  },
  commentItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
  },
  chatBox: {
    padding: 14,
    borderRadius: 15,
  },
  messageBubble: {
    padding: 12,
    backgroundColor: "#342444",
    borderRadius: 12,
    marginBottom: 9,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 10,
  },
});
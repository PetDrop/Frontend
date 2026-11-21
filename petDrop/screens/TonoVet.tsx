import * as React from "react";
import { ScrollView, Text, View } from "react-native";
import TopBottomBar from "../components/TopBottomBar";
import { ScreenEnum } from "../GlobalStyles";
import styles from "../styles/TonoVet.styles";
import { NavigationProp } from "@react-navigation/native";
import VideoScreen from "../components/VideoScreen";
import HelpButton from "../components/HelpButton";
import HelpPopup from "../components/HelpPopup";
import { useState } from "react";
import Header from "../components/Header";

interface Props {
  navigation: NavigationProp<any>;
}

const TonoVet = ({ navigation }: Props) => {
  const [showHelp, setShowHelp] = useState(false);

  const TONOVET_PET_VIDEO = "cqpBJ_85O8s";
  const TONOVET_PLUS_VIDEO = "x4pYXt5pExk";
  const TONOVET_PRO_VIDEO = "s2AY0ikMJVg";

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <Header navigation={navigation} />

        {/* Page Title */}
        <Text style={styles.pageTitle}>
          How to Use TONOVET Devices
        </Text>

        {/* TONOVET Pet */}
        <View style={styles.videoSection}>
          <Text style={styles.videoTitle}>TONOVET Pet</Text>
          <VideoScreen videoId={TONOVET_PET_VIDEO} width="100%" />
        </View>

        {/* TONOVET Plus */}
        <View style={styles.videoSection}>
          <Text style={styles.videoTitle}>TONOVET Plus</Text>
          <VideoScreen videoId={TONOVET_PLUS_VIDEO} width="100%" />
        </View>

        {/* TONOVET Pro */}
        <View style={styles.videoSection}>
          <Text style={styles.videoTitle}>TONOVET Pro</Text>
          <VideoScreen videoId={TONOVET_PRO_VIDEO} width="100%" />
        </View>

      </ScrollView>

      {/* Bottom Navigation */}
      <TopBottomBar
        navigation={navigation}
        currentScreen={ScreenEnum.TonoVet}
      />

      {/* Help */}
      <HelpButton onPress={() => setShowHelp(true)} />
      <HelpPopup
        isVisible={showHelp}
        helpText="Watch these instructional videos to learn how to properly use the TONOVET Pet, TONOVET Plus, and TONOVET Pro devices."
        onClose={() => setShowHelp(false)}
      />
    </View>
  );
};

export default TonoVet;

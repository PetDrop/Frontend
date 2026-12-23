import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Image,
    NativeScrollEvent,
    NativeSyntheticEvent,
    Dimensions,
    Pressable,
    Linking,
} from 'react-native';
import TopBottomBar from '../components/TopBottomBar';
import Header from '../components/Header';
import { styles } from '../styles/Sponsors.styles';
import { NavigationProp } from '@react-navigation/native';
import { ScreenEnum } from '../GlobalStyles';
import { GET_ALL_SPONSORS, httpRequest } from '../data/endpoints';
import { Sponsor } from '../data/dataTypes';
import SponsorImage from '../components/Sponsors/SponsorImage';

const { width, height } = Dimensions.get('window');

const Sponsors = ({ navigation }: { navigation: NavigationProp<any> }) => {
    // active pagination dot
    const [activeIndex, setActiveIndex] = useState(0);

    // get all sponsors from db
    const [sponsors, setSponsors] = useState<Sponsor[]>([]);

    const getSponsors = async () => {
        const response = await httpRequest(GET_ALL_SPONSORS, 'GET', '', false);

        if (response.ok) {
            setSponsors(await response.json());
        } else {
            console.log('Failed to get sponsors: error code ' + response.status);
        }
    };

    useEffect(() => {
        getSponsors();
    }, []);

    // Open the sponsor's website/link
    const openSponsorLink = async (link?: string) => {
        if (!link?.trim()) {
            return;
        }

        try {
            const supported = await Linking.canOpenURL(link);

            if (supported) {
                await Linking.openURL(link);
            } else {
                console.log('Cannot open sponsor link: ' + link);
            }
        } catch (error) {
            console.log('Failed to open sponsor link:', error);
        }
    };

    // used to determine which pagination dot should be active
    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const scrollX = event.nativeEvent.contentOffset.x;
        const index = Math.round(scrollX / width);
        setActiveIndex(index);
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerWrapper}>
                <Header navigation={navigation} />
            </View>

            <Text style={styles.header}>{`Thank You To \nOur Sponsors!`}</Text>

            {/* horizontal scrollview for sponsors */}
            <ScrollView
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                snapToInterval={width}
                decelerationRate="fast"
                scrollEventThrottle={16}
            >
                {/* sponsor cards */}
                {sponsors.map((sponsor) => {
                    const hasImage = !!sponsor.image?.trim();
                    const hasLink = !!sponsor.link?.trim();

                    return (
                        <View key={sponsor.id} style={styles.card}>

                            {/* Sponsor name */}
                            {sponsor.link?.trim() ? (
                                <Pressable
                                    onPress={() => openSponsorLink(sponsor.link)}
                                    accessibilityRole="link"
                                    accessibilityLabel={`Visit ${sponsor.name}`}
                                >
                                    <Text style={styles.name}>
                                        {sponsor.name}
                                    </Text>
                                </Pressable>
                            ) : (
                                <Text style={styles.name}>
                                    {sponsor.name}
                                </Text>
                            )}

                            {/* Sponsor image */}
                            {sponsor.image?.trim() ? (
                                <View style={styles.imageContainer}>
                                    <SponsorImage
                                        uri={sponsor.image}
                                        onPress={
                                            sponsor.link?.trim()
                                                ? () => openSponsorLink(sponsor.link)
                                                : undefined
                                        }
                                    />
                                </View>
                            ) : null}

                            {/* Sponsor description */}
                            <View style={styles.descriptionContainer}>
                                <ScrollView
                                    showsVerticalScrollIndicator={true}
                                    nestedScrollEnabled={true}
                                >
                                    <Text style={styles.description}>
                                        {sponsor.description}
                                    </Text>
                                </ScrollView>
                            </View>
                        </View>
                    );
                })}
            </ScrollView>

            {/* pagination for sponsor cards */}
            <View style={styles.pagination}>
                {sponsors.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            { opacity: index === activeIndex ? 1 : 0.3 },
                        ]}
                    />
                ))}
            </View>

            <TopBottomBar
                navigation={navigation}
                currentScreen={ScreenEnum.Sponsors}
            />
        </View>
    );
};

export default Sponsors;
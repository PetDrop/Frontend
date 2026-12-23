import { useState } from "react";
import { Image, View, Pressable, Dimensions } from "react-native";
import React from "react";

type SponsorImageProps = {
    uri: string;
    onPress?: () => void;
};

const { width, height } = Dimensions.get('window');

// Keep logos within the card's image area while preserving their aspect ratio.
const MAX_IMAGE_WIDTH = width * 0.8 * 0.85;
const MAX_IMAGE_HEIGHT = height * 0.22;

const SponsorImage = ({ uri, onPress }: SponsorImageProps) => {
    const [imageSize, setImageSize] = useState({
        width: MAX_IMAGE_WIDTH,
        height: MAX_IMAGE_WIDTH / 5,
    });

    const handleImageLoad = (event: any) => {
        const { width: originalWidth, height: originalHeight } =
            event.nativeEvent.source;

        if (!originalWidth || !originalHeight) return;

        const scale = Math.min(
            MAX_IMAGE_WIDTH / originalWidth,
            MAX_IMAGE_HEIGHT / originalHeight
        );

        setImageSize({
            width: originalWidth * scale,
            height: originalHeight * scale,
        });
    };

    const image = (
        <Image
            source={{ uri }}
            style={{
                width: '100%',
                height: '100%',
            }}
            resizeMode="contain"
            onLoad={handleImageLoad}
            onError={(error) =>
                console.warn('Failed to load sponsor image:', error.nativeEvent)
            }
        />
    );

    if (onPress) {
        return (
            <Pressable
                style={imageSize}
                onPress={onPress}
                accessibilityRole="link"
            >
                {image}
            </Pressable>
        );
    }

    return (
        <View style={imageSize}>
            {image}
        </View>
    );
};

export default SponsorImage;
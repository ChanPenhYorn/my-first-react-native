// import { ImageSourcePropType } from "react-native";
// import { Gesture, GestureDetector } from "react-native-gesture-handler";
// import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

// type Prop = {
//     imageSize: number;
//     stickerSource: ImageSourcePropType;
// }

// export default function EmojiSticker({ imageSize, stickerSource }: Prop) {

//     const scaleImage = useSharedValue(imageSize);
//     const translateX = useSharedValue(0)
//     const translateY = useSharedValue(0)


//     const doubleTap = Gesture.Tap().numberOfTaps(2).onStart(() => {
//         if (scaleImage.value !== imageSize * 2) {
//             scaleImage.value = withSpring(imageSize * 2);
//         } else {
//             scaleImage.value = Math.round(scaleImage.value / 2)
//         }
//     });

//     const imageStyle = useAnimatedStyle(() => {
//         return {
//             width: withSpring(scaleImage.value),
//             height: withSpring(scaleImage.value)
//         }
//     })

//     const drag = Gesture.Pan()
//         .onChange(event => {
//             {
//                 translateX.value += event.changeX;
//                 translateY.value += event.changeY;

//             }
//         })

//     const containerStyle = useAnimatedStyle(() => {
//         return {
//             transform: [
//                 {
//                     translateX: translateX.value
//                 },
//                 {
//                     translateY: translateY.value
//                 }
//             ]
//         }
//     })

//     return (


//         <GestureDetector gesture={drag}>
//             <Animated.View style={[containerStyle, { top: -350 }]}>
//                 <GestureDetector gesture={doubleTap}>
//                     <Animated.Image source={stickerSource}
//                         resizeMode="contain"
//                         style={imageStyle}>
//                     </Animated.Image>

//                 </GestureDetector>
//             </Animated.View>       <Animated.View style={{ top: -350 }}>
//                 <GestureDetector gesture={doubleTap}>
//                     <Animated.Image source={stickerSource}
//                         resizeMode="contain"
//                         style={imageStyle}>
//                     </Animated.Image>

//                 </GestureDetector>
//             </Animated.View>       <Animated.View style={{ top: -350 }}>
//                 <GestureDetector gesture={doubleTap}>
//                     <Animated.Image source={stickerSource}
//                         resizeMode="contain"
//                         style={imageStyle}>
//                     </Animated.Image>

//                 </GestureDetector>
//             </Animated.View>
//         </GestureDetector>
//     );
// }

import React from "react";
import { ImageSourcePropType } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type Prop = {
    imageSize: number;
    stickerSource: ImageSourcePropType;
}

export default function EmojiSticker({ imageSize, stickerSource }: Prop) {
    // scale as multiplier (1 = original)
    const scale = useSharedValue(1);

    // base (accumulated) position and transient translation during a pan
    const baseX = useSharedValue(0);
    const baseY = useSharedValue(0);
    const translationX = useSharedValue(0);
    const translationY = useSharedValue(0);

    // double tap toggles between 1 and 2
    const doubleTap = Gesture.Tap()
        .numberOfTaps(2)
        .onStart(() => {
            scale.value = withSpring(scale.value === 2 ? 1 : 2);
        });

    // pan gesture: onStart reset transient translation, onUpdate use translation, onEnd accumulate to base
    const pan = Gesture.Pan()
        .onStart(() => {
            translationX.value = 0;
            translationY.value = 0;
        })
        .onUpdate((event) => {
            // use translationX / translationY which are provided by the API
            translationX.value = event.translationX;
            translationY.value = event.translationY;
        })
        .onEnd(() => {
            // accumulate final position into base values and reset transient translations
            baseX.value = baseX.value + translationX.value;
            baseY.value = baseY.value + translationY.value;
            translationX.value = 0;
            translationY.value = 0;
        });

    // allow both gestures on same view
    const gesture = Gesture.Simultaneous(pan, doubleTap);

    const animatedStyle = useAnimatedStyle(() => {
        const tx = baseX.value + translationX.value;
        const ty = baseY.value + translationY.value;

        return {
            transform: [
                { translateX: tx },
                { translateY: ty },
                { scale: withSpring(scale.value) },
            ],
            width: imageSize,
            height: imageSize,
        };
    });

    return (
        <GestureDetector gesture={gesture}>
            <Animated.View style={[animatedStyle, { position: 'absolute', top: -350 }]}>
                <Animated.Image
                    source={stickerSource}
                    resizeMode="contain"
                    style={{ width: '100%', height: '100%' }}
                />
            </Animated.View>
        </GestureDetector>
    );
}

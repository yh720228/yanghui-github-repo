import AVFoundation
import CoreGraphics
import ImageIO

let asset = AVURLAsset(url: URL(fileURLWithPath: "/Users/yanghui/Downloads/RPReplay_Final1681789622.MP4"))
let generator = AVAssetImageGenerator(asset: asset)
generator.appliesPreferredTrackTransform = true

let time = CMTime(seconds: 2.0, preferredTimescale: 600)
do {
    let imageRef = try generator.copyCGImage(at: time, actualTime: nil)
    let destination = CGImageDestinationCreateWithURL(URL(fileURLWithPath: "frame.png") as CFURL, kUTTypePNG, 1, nil)!
    CGImageDestinationAddImage(destination, imageRef, nil)
    CGImageDestinationFinalize(destination)
    print("Success: frame.png saved")
} catch {
    print("Error: \(error)")
}

# 🌍 Travel Explorer - One-Page Travel Website

A modern, responsive one-page travel website that dynamically loads content from CSV files and displays images from S3. Features automated deployment via GitHub Actions.

## ✨ Features

- **Dynamic Content**: Loads destinations, contact info, and testimonials from CSV files
- **S3 Image Integration**: Displays destination images directly from AWS S3
- **Responsive Design**: Modern, mobile-friendly interface with smooth animations
- **Interactive Forms**: Contact form and testimonial submission
- **Automated Deployment**: GitHub Actions workflow for continuous deployment
- **Error Handling**: Graceful fallbacks for missing data or images

## 🚀 Quick Start

### 1. Clone and Deploy
```bash
git clone <your-repo-url>
cd <your-repo-name>
# Push to GitHub to trigger deployment
```

### 2. Update Content
Edit the CSV files in the `data/` folder:
- `destinations.csv` - Add/update travel destinations
- `contact.csv` - Update contact information  
- `user_inputs.csv` - Add customer testimonials

### 3. Upload Images to S3
1. Go to your AWS S3 bucket
2. Upload destination images (e.g., `paris.jpg`, `tokyo.jpg`)
3. Make images public or set appropriate permissions
4. Copy the public URL (e.g., `https://your-bucket.s3.amazonaws.com/paris.jpg`)
5. Update the `image_url` column in `destinations.csv`

## 📁 File Structure

```
├── public/
│   ├── index.html          # Main website page
│   ├── style.css           # Styling and responsive design
│   └── script.js           # JavaScript functionality
├── data/
│   ├── destinations.csv    # Travel destinations data
│   ├── contact.csv         # Contact information
│   └── user_inputs.csv     # Customer testimonials
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions deployment
└── README.md
```

## 📊 CSV Format Guidelines

### destinations.csv
```csv
name,description,image_url
Paris,City of lights and romance,https://your-bucket.s3.amazonaws.com/paris.jpg
Tokyo,Modern & traditional culture,https://your-bucket.s3.amazonaws.com/tokyo.jpg
```

### contact.csv
```csv
field,value
email,info@travelexplorer.com
phone,+1 (555) 123-4567
address,123 Travel Street, Adventure City, AC 12345
```

### user_inputs.csv
```csv
name,message
Alice Johnson,Amazing experience in Paris! The Eiffel Tower was breathtaking.
Bob Smith,Tokyo exceeded all expectations. The blend of modern and traditional was incredible.
```

## 🔧 S3 Setup Instructions

### 1. Create S3 Bucket
1. Log into AWS Console
2. Go to S3 service
3. Click "Create bucket"
4. Choose a unique name (e.g., `my-travel-website-images`)
5. Select your preferred region
6. Uncheck "Block all public access" (or configure bucket policy)
7. Click "Create bucket"

### 2. Configure Bucket Permissions
Add this bucket policy to make images publicly accessible:
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name/*"
        }
    ]
}
```

### 3. Upload Images
1. Click on your bucket
2. Click "Upload"
3. Select your destination images
4. Click "Upload"
5. Copy the public URL for each image

### 4. Get Image URLs
The public URL format is:
```
https://your-bucket-name.s3.amazonaws.com/image-name.jpg
```

## 🚀 Deployment

### GitHub Pages (Automatic)
1. Push changes to the `main` branch
2. GitHub Actions will automatically:
   - Build the site
   - Deploy to GitHub Pages
3. Your site will be available at: `https://your-username.github.io/your-repo-name`

### Manual Deployment
If you prefer manual deployment:
1. Copy files from `public/` and `data/` to your web server
2. Ensure your server can serve static files
3. Update any absolute paths if needed

## 🔍 Troubleshooting

### Images Not Loading
- Check S3 bucket permissions
- Verify image URLs in `destinations.csv`
- Ensure images are publicly accessible
- Check browser console for CORS errors

### CSV Data Not Loading
- Verify CSV file format (no extra spaces, proper commas)
- Check file paths in `script.js`
- Ensure CSV files are in the `data/` folder
- Check browser console for fetch errors

### Deployment Issues
- Check GitHub Actions logs
- Verify repository settings
- Ensure GitHub Pages is enabled
- Check branch name matches workflow trigger

## 🎨 Customization

### Styling
- Edit `public/style.css` to change colors, fonts, and layout
- Modify CSS variables for easy theme changes
- Add custom animations and effects

### Functionality
- Extend `public/script.js` for additional features
- Add new CSV files for different content types
- Implement form submission to backend services

### Content
- Add more destination categories
- Include pricing information
- Add booking functionality
- Integrate with travel APIs

## 📱 Mobile Responsiveness

The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🔒 Security Considerations

- S3 bucket permissions should be carefully configured
- Consider using CloudFront for better performance
- Implement proper CORS policies
- Use HTTPS for all external resources

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For issues and questions:
- Check the troubleshooting section above
- Review browser console for errors
- Open an issue on GitHub
- Contact the maintainer

---

**Happy Traveling! ✈️🌍**
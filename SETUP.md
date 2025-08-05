# 🚀 Complete Setup Guide - Travel Explorer Website

This guide will walk you through setting up your travel website from scratch, including S3 image hosting and GitHub Actions deployment.

## 📋 Prerequisites

- GitHub account
- AWS account (for S3 image hosting)
- Basic knowledge of Git

## 🎯 Step-by-Step Setup

### 1. GitHub Repository Setup

#### Create New Repository
1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name: `travel-explorer-website`
4. Description: `A modern travel website with dynamic content`
5. Make it **Public** (required for GitHub Pages)
6. Don't initialize with README (we'll push our files)
7. Click "Create repository"

#### Clone and Push Files
```bash
# Clone your new repository
git clone https://github.com/YOUR_USERNAME/travel-explorer-website.git
cd travel-explorer-website

# Copy all the files from this project to your repository
# (All the files we created: public/, data/, .github/, etc.)

# Add and commit files
git add .
git commit -m "Initial commit: Travel website with CSV data and S3 integration"
git push origin main
```

### 2. AWS S3 Setup

#### Create S3 Bucket
1. Go to [AWS Console](https://console.aws.amazon.com)
2. Navigate to S3 service
3. Click "Create bucket"
4. **Bucket name**: `your-travel-website-images` (must be globally unique)
5. **Region**: Choose closest to your users
6. **Block Public Access**: Uncheck "Block all public access"
7. Click "Create bucket"

#### Configure Bucket Permissions
1. Click on your bucket name
2. Go to "Permissions" tab
3. Click "Bucket policy"
4. Add this policy (replace `your-bucket-name` with your actual bucket name):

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

5. Click "Save changes"

#### Upload Destination Images
1. In your S3 bucket, click "Upload"
2. Select your destination images (e.g., `paris.jpg`, `tokyo.jpg`, etc.)
3. Click "Upload"
4. After upload, click on each image to get the public URL
5. Copy the URLs (format: `https://your-bucket-name.s3.amazonaws.com/image-name.jpg`)

#### Update CSV File
1. Edit `data/destinations.csv`
2. Replace the placeholder URLs with your actual S3 image URLs:

```csv
name,description,image_url
Paris,City of lights and romance,https://your-bucket-name.s3.amazonaws.com/paris.jpg
Tokyo,Modern & traditional culture,https://your-bucket-name.s3.amazonaws.com/tokyo.jpg
New York,The city that never sleeps,https://your-bucket-name.s3.amazonaws.com/newyork.jpg
London,Historic capital of England,https://your-bucket-name.s3.amazonaws.com/london.jpg
Barcelona,Art and architecture paradise,https://your-bucket-name.s3.amazonaws.com/barcelona.jpg
```

### 3. GitHub Pages Configuration

#### Enable GitHub Pages
1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" section
4. **Source**: Select "Deploy from a branch"
5. **Branch**: Select "gh-pages" (will be created by GitHub Actions)
6. Click "Save"

#### Verify GitHub Actions
1. Go to "Actions" tab in your repository
2. You should see the workflow running after your push
3. Wait for it to complete (green checkmark)

### 4. Customize Your Content

#### Update Contact Information
Edit `data/contact.csv`:
```csv
field,value
email,your-email@example.com
phone,+1 (555) 123-4567
address,Your Business Address
website,www.yourwebsite.com
hours,Mon-Fri: 9AM-6PM, Sat: 10AM-4PM
social,Instagram: @yourtravelagency
```

#### Add Your Testimonials
Edit `data/user_inputs.csv`:
```csv
name,message
John Doe,Amazing experience in Paris! The Eiffel Tower was breathtaking at sunset.
Jane Smith,Tokyo exceeded all expectations. The blend of modern and traditional was incredible.
```

#### Customize Styling (Optional)
Edit `public/style.css` to change:
- Colors (search for `#667eea`, `#764ba2`)
- Fonts (currently using Poppins from Google Fonts)
- Layout and spacing

### 5. Test Your Website

#### Local Testing
```bash
# Install dependencies
npm install

# Start local server
npm start

# Open http://localhost:3000 in your browser
```

#### Check Live Site
After deployment, visit: `https://YOUR_USERNAME.github.io/travel-explorer-website`

### 6. Optional: S3 Website Hosting

If you prefer to host the entire website on S3 instead of GitHub Pages:

#### Create Website Bucket
1. Create another S3 bucket for the website
2. Enable "Static website hosting"
3. Set index document to `index.html`

#### Configure GitHub Actions Secrets
1. Go to repository Settings → Secrets and variables → Actions
2. Add these secrets:
   - `AWS_ACCESS_KEY_ID`: Your AWS access key
   - `AWS_SECRET_ACCESS_KEY`: Your AWS secret key
   - `AWS_REGION`: Your AWS region (e.g., `us-east-1`)
   - `S3_BUCKET`: Your website bucket name

#### Update Workflow
The workflow already includes S3 deployment. It will automatically deploy to S3 when you push to main.

## 🔧 Troubleshooting

### Images Not Loading
- Check S3 bucket permissions
- Verify image URLs in CSV file
- Test URLs directly in browser
- Check browser console for CORS errors

### Website Not Deploying
- Check GitHub Actions logs
- Verify GitHub Pages is enabled
- Ensure repository is public
- Check branch name is `main`

### CSV Data Not Loading
- Check CSV file format (no extra spaces)
- Verify file paths in `script.js`
- Check browser console for errors
- Ensure CSV files are in `data/` folder

## 📱 Mobile Testing

Test your website on:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Mobile devices (iOS Safari, Android Chrome)
- Tablets (iPad, Android tablets)

## 🔄 Updating Content

### Add New Destinations
1. Upload new image to S3
2. Add new row to `data/destinations.csv`
3. Commit and push to GitHub
4. Website updates automatically

### Update Contact Info
1. Edit `data/contact.csv`
2. Commit and push
3. Changes appear immediately

### Add Testimonials
1. Edit `data/user_inputs.csv`
2. Commit and push
3. New testimonials appear on site

## 🎨 Advanced Customization

### Add More Sections
1. Add new section to `public/index.html`
2. Add corresponding CSS in `public/style.css`
3. Add JavaScript functionality in `public/script.js`
4. Create new CSV file if needed

### Integrate with Backend
- Replace form submissions with API calls
- Add database integration
- Implement user authentication
- Add booking functionality

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review browser console for errors
3. Check GitHub Actions logs
4. Open an issue on GitHub

---

**🎉 Congratulations! Your travel website is now live and ready to showcase amazing destinations!** 
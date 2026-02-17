'use client';

import React from 'react';

const GlobalImpactGraph = () => {
  return (
    <div className="relative w-[300px] h-[300px] bg-gradient-to-t from-white/20 to-white/5 rounded-3xl p-0.5 shadow-lg shadow-black/30 mx-auto">
      <div className="w-full h-full bg-background rounded-3xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-5">
          {['1H', '1D', '1W', '1M', 'ALL'].map((tag, i) => (
            <label key={tag} className="relative flex items-center justify-center w-10 rounded-xl text-muted-foreground font-sans text-xs font-semibold cursor-pointer hover:text-foreground">
              <input type="radio" name="radio" defaultChecked={tag === '1W'} className="peer hidden" />
              <span className="w-full p-1.5 flex items-center justify-center rounded-xl z-[1] transition-all peer-checked:text-foreground peer-checked:scale-110 peer-checked:bg-white/10">{tag}</span>
            </label>
          ))}
        </div>
        <div className="flex flex-col px-5 font-medium">
          <p className="text-gradient-green font-headline text-lg">5,200+ scans</p>
          <p className="text-green-400 text-sm">+12% this week</p>
        </div>
        <div className="charts-lines relative w-full h-full">
          <i className="icon-week absolute inset-0 flex w-full h-full">
            <svg viewBox="0 0 469 262" fill="none" className="graph-svg">
              <path d="M2.5 261L6.42112 216.887C6.4726 216.308 6.69121 215.757 7.05039 215.3L11.359 209.816C11.7743 209.287 12 208.635 12 207.962V202.987C12 202.346 12.2055 201.722 12.5863 201.206L27.2479 181.342C27.4151 181.115 27.5496 180.866 27.6474 180.602L31.7748 169.458C32.2107 168.281 33.333 167.5 34.588 167.5H35.5756C37.8226 167.5 39.292 169.89 38.4086 171.956C36.1137 177.322 34.0615 183.976 36.5 185.5C39.338 187.274 43.1722 202.55 45.2823 212.494C45.6701 214.321 47.5992 215.378 49.3403 214.701L53.6761 213.015C54.5141 212.689 55.1618 212.004 55.4407 211.15L78.3519 140.954C78.45 140.653 78.5 140.339 78.5 140.023V114.385C78.5 114.129 78.5327 113.875 78.5974 113.627L95.9026 47.3728C95.9673 47.1253 96 46.8705 96 46.6147V27L102.483 117.259C102.494 117.42 102.519 117.578 102.555 117.735L108.878 144.485C108.959 144.826 109.098 145.15 109.291 145.442L117.591 158.073C118.871 160.022 121.788 159.829 122.8 157.729L131.594 139.49C132.629 137.343 135.632 137.202 136.864 139.241L147.401 156.681C148.059 157.771 149.334 158.326 150.581 158.067L170.757 153.863C171.832 153.639 172.942 154.020 173.654 154.856L187.803 171.481C189.536 173.517 192.865 172.441 193.078 169.776L199.81 85.6203C200.037 82.7832 203.718 81.8273 205.297 84.1955L227.5 117.5L230.279 122.299C231.461 124.342 234.43 124.282 235.53 122.194L237.842 117.801C237.947 117.601 238.074 117.414 238.222 117.242L261.286 90.4123C262.029 89.5473 263.199 89.1789 264.304 89.4616L280.695 93.6546C282.448 94.1029 284.196 92.9099 284.416 91.1144L294.882 6.02633C295.16 3.76377 297.761 2.62601 299.611 3.95714L322.945 20.7414C323.618 21.2254 324.061 21.9662 324.168 22.7881L335.097 106.419C335.317 108.103 336.89 109.268 338.565 108.989L365.007 104.582C366.835 104.277 368.5 105.688 368.5 107.541V116.792C368.5 117.258 368.608 117.717 368.817 118.133L385.671 151.842C386.179 152.858 387.218 153.5 388.354 153.5H393.231C393.736 153.5 394.232 153.373 394.674 153.13L406.191 146.814C407.884 145.886 409.999 146.775 410.522 148.633L418.132 175.692C418.366 176.523 418.23 177.415 417.76 178.139L412.903 185.611C412.341 186.476 412.262 187.568 412.694 188.504L426.196 217.757C426.686 218.82 427.749 219.5 428.919 219.5H439.146C440.282 219.5 441.321 220.142 441.829 221.158L454.169 245.839C454.387 246.273 454.706 246.648 455.1 246.932L467 255.5" stroke="url(#paint0_linear_230_5)" strokeWidth={5} strokeDasharray={1500} />
              <defs>
                <linearGradient id="paint0_linear_230_5" x1={3} y1={176} x2={463} y2={189} gradientUnits="userSpaceOnUse">
                    <stop stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                    <stop offset="0.5" stopColor="hsl(var(--primary))" />
                    <stop offset={1} stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </i>
          <div className="absolute inset-0 flex justify-evenly">
            <span className="w-[1.5px] h-full mx-4 bg-gradient-to-t from-transparent via-white/5 to-transparent" />
            <span className="w-[1.5px] h-full mx-4 bg-gradient-to-t from-transparent via-white/5 to-transparent" />
            <span className="w-[1.5px] h-full mx-4 bg-gradient-to-t from-transparent via-white/5 to-transparent" />
            <span className="w-[1.5px] h-full mx-4 bg-gradient-to-t from-transparent via-white/5 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalImpactGraph;
